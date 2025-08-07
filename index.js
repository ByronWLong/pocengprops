#!/usr/bin/env node

const fetch = require('node-fetch');

/**
 * Caseware Cloud Engagement Properties Fetcher
 * 
 * Usage: node index.js <engagementId> <bearerToken>
 * Example: node index.js H7ifV-xtThqUxyl8wetA4g ZTAxMmFi...
 */

class EngagementPropertiesFetcher {
  constructor(engagementId, bearerToken) {
    this.engagementId = engagementId;
    this.bearerToken = bearerToken;
    this.baseUrl = 'https://us.cwcloudtest.com/byron10/e/eng';
  }

  /**
   * Fetch engagement properties from the API
   */
  async fetchEngagementProperties() {
    const url = `${this.baseUrl}/${this.engagementId}/api/v1.10.0/engagement/getEngagementProperties`;
    
    try {
      console.log('🔍 Fetching engagement properties...\n');
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.bearerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.objects && data.objects.length > 0) {
        return data.objects[0];
      } else {
        throw new Error('No engagement data found in response');
      }
    } catch (error) {
      console.error('❌ Error fetching engagement properties:', error.message);
      throw error;
    }
  }

  /**
   * Format currency display
   */
  formatCurrency(engagement) {
    const currencyInfo = engagement.currencyInfo;
    if (currencyInfo) {
      return `${engagement.currency} (${currencyInfo.name}) - Symbol: ${currencyInfo.symbol}`;
    }
    return engagement.currency || 'N/A';
  }

  /**
   * Format date display
   */
  formatDate(dateString) {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  }

  /**
   * Generate and display engagement summary
   */
  displayEngagementSummary(engagement) {
    console.log('📊 ENGAGEMENT PROPERTIES SUMMARY');
    console.log('═'.repeat(50));
    console.log();
    
    // Basic Information
    console.log('📋 BASIC INFORMATION');
    console.log('─'.repeat(25));
    console.log(`• ID: ${engagement.id}`);
    console.log(`• Name: ${engagement.name}`);
    console.log(`• Product: ${engagement.productName}`);
    console.log(`• Number: ${engagement.number}`);
    console.log(`• File Name: ${engagement.fileName}`);
    console.log(`• Version: ${engagement.version}`);
    console.log(`• Created: ${this.formatDate(engagement.createTime)}`);
    console.log();

    // Status & Workflow
    console.log('🔄 STATUS & WORKFLOW');
    console.log('─'.repeat(25));
    console.log(`• Current Status: ${engagement.workflowStatus.name}`);
    console.log(`• Status Description: ${engagement.workflowStatus.description}`);
    console.log(`• Lockdown Status: ${engagement.lockdownStatus ? 'Locked' : 'Unlocked'}`);
    console.log();

    // Company Information
    if (engagement.parentEntity) {
      console.log('🏢 COMPANY INFORMATION');
      console.log('─'.repeat(25));
      console.log(`• Entity Name: ${engagement.parentEntity.name}`);
      console.log(`• Entity Number: ${engagement.parentEntity.entityNo?.trim() || 'N/A'}`);
      console.log(`• Business Number: ${engagement.parentEntity.businessNumber || 'N/A'}`);
      console.log(`• Organization Type: ${engagement.parentEntity.organizationType}`);
      console.log(`• Country: ${engagement.parentEntity.countryName} (${engagement.parentEntity.countryCode})`);
      console.log(`• Status: ${engagement.parentEntity.status}`);
      if (engagement.parentEntity.startDate) {
        console.log(`• Start Date: ${engagement.parentEntity.startDate}`);
      }
      console.log();
    }

    // Financial Information
    console.log('💰 FINANCIAL INFORMATION');
    console.log('─'.repeat(25));
    console.log(`• Currency: ${this.formatCurrency(engagement)}`);
    console.log(`• Current Period: ${engagement.currentPeriod}`);
    if (engagement.layout && engagement.layout.sequences) {
      const currentSeq = engagement.layout.sequences[engagement.currentPeriod];
      if (currentSeq && currentSeq.periods && currentSeq.periods[0]) {
        const period = currentSeq.periods[0];
        console.log(`• Period: ${period.start.month}/${period.start.day}/${period.start.year} - ${period.end.month}/${period.end.day}/${period.end.year}`);
      }
    }
    console.log();

    // Firm Information
    console.log('🏦 FIRM INFORMATION');
    console.log('─'.repeat(25));
    console.log(`• Firm: ${engagement.firm}`);
    console.log(`• Firm UUID: ${engagement.firmUuid}`);
    if (engagement.firmEntity) {
      console.log(`• Firm Name: ${engagement.firmEntity.name}`);
      if (engagement.firmEntity.addresses && engagement.firmEntity.addresses.length > 0) {
        const addr = engagement.firmEntity.addresses[0];
        console.log(`• Address: ${addr.line1}, ${addr.city}, ${addr.region}, ${addr.country} ${addr.postalCode}`);
      }
    }
    console.log();

    // Technical Details
    console.log('⚙️  TECHNICAL DETAILS');
    console.log('─'.repeat(25));
    console.log(`• SE Version: ${engagement.seVersion}`);
    console.log(`• Template Version: Company ${engagement.templateVersion.company}, Dist ${engagement.templateVersion.dist}`);
    console.log(`• Source Template: ${engagement.source}`);
    console.log(`• Mode: ${engagement.mode}`);
    console.log(`• Consolidated: ${engagement.consolidated ? 'Yes' : 'No'}`);
    console.log(`• Transactions Available: ${engagement.transactionsAvailable ? 'Yes' : 'No'}`);
    console.log();

    // Workflow Stages
    if (engagement.workflow && engagement.workflow.length > 0) {
      console.log('📋 WORKFLOW STAGES');
      console.log('─'.repeat(25));
      engagement.workflow.forEach((stage, index) => {
        const isCurrent = stage.id === engagement.workflowStatus.id;
        const marker = isCurrent ? '👉' : '  ';
        console.log(`${marker} ${index + 1}. ${stage.name} - ${stage.description}`);
      });
      console.log();
    }

    console.log('✅ Summary complete!');
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length !== 2) {
    console.error('❌ Usage: node index.js <engagementId> <bearerToken>');
    console.error('📝 Example: node index.js H7ifV-xtThqUxyl8wetA4g ZTAxMmFi...');
    process.exit(1);
  }

  const [engagementId, bearerToken] = args;
  
  if (!engagementId || !bearerToken) {
    console.error('❌ Both engagement ID and bearer token are required');
    process.exit(1);
  }

  try {
    const fetcher = new EngagementPropertiesFetcher(engagementId, bearerToken);
    const engagement = await fetcher.fetchEngagementProperties();
    fetcher.displayEngagementSummary(engagement);
  } catch (error) {
    console.error('💥 Application failed:', error.message);
    process.exit(1);
  }
}

// Run the application
if (require.main === module) {
  main();
}

module.exports = { EngagementPropertiesFetcher };
