// Open Banking API Integration for South African Banks
// This would integrate with actual banking APIs in production

export interface BankingProvider {
  id: string;
  name: string;
  apiEndpoint: string;
  authMethod: 'oauth2' | 'api_key' | 'certificate';
  supportedFeatures: string[];
  testMode: boolean;
}

export interface AccountData {
  accountId: string;
  accountType: string;
  accountNumber: string;
  balance: number;
  currency: string;
  accountHolder: string;
  bank: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  description: string;
  date: string;
  category: string;
  merchant?: string;
  reference?: string;
  balance: number;
}

// Mock implementation for demo purposes
export class OpenBankingAPI {
  private static instance: OpenBankingAPI;
  private providers: Map<string, BankingProvider> = new Map();

  private constructor() {
    this.initializeProviders();
  }

  public static getInstance(): OpenBankingAPI {
    if (!OpenBankingAPI.instance) {
      OpenBankingAPI.instance = new OpenBankingAPI();
    }
    return OpenBankingAPI.instance;
  }

  private initializeProviders() {
    const providers: BankingProvider[] = [
      {
        id: 'standard-bank',
        name: 'Standard Bank',
        apiEndpoint: 'https://api.standardbank.co.za/v1',
        authMethod: 'oauth2',
        supportedFeatures: ['accounts', 'transactions', 'balance', 'payments'],
        testMode: true
      },
      {
        id: 'fnb',
        name: 'First National Bank',
        apiEndpoint: 'https://api.fnb.co.za/v1',
        authMethod: 'oauth2',
        supportedFeatures: ['accounts', 'transactions', 'balance'],
        testMode: true
      },
      {
        id: 'absa',
        name: 'Absa Bank',
        apiEndpoint: 'https://api.absa.co.za/v1',
        authMethod: 'oauth2',
        supportedFeatures: ['accounts', 'transactions', 'balance', 'investments'],
        testMode: true
      },
      {
        id: 'nedbank',
        name: 'Nedbank',
        apiEndpoint: 'https://api.nedbank.co.za/v1',
        authMethod: 'oauth2',
        supportedFeatures: ['accounts', 'transactions', 'balance'],
        testMode: true
      },
      {
        id: 'capitec',
        name: 'Capitec Bank',
        apiEndpoint: 'https://api.capitecbank.co.za/v1',
        authMethod: 'api_key',
        supportedFeatures: ['accounts', 'transactions', 'balance'],
        testMode: true
      }
    ];

    providers.forEach(provider => {
      this.providers.set(provider.id, provider);
    });
  }

  public async authenticateUser(
    bankId: string, 
    credentials: { username: string; password: string; pin?: string }
  ): Promise<{ success: boolean; token?: string; error?: string }> {
    // Simulate authentication process
    await new Promise(resolve => setTimeout(resolve, 1500));

    const provider = this.providers.get(bankId);
    if (!provider) {
      return { success: false, error: 'Bank not supported' };
    }

    // In production, this would make actual API calls
    if (provider.testMode) {
      // Simulate successful authentication
      return {
        success: true,
        token: `mock_token_${bankId}_${Date.now()}`
      };
    }

    return { success: false, error: 'Authentication failed' };
  }

  public async getAccounts(bankId: string, token: string): Promise<AccountData[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const provider = this.providers.get(bankId);
    if (!provider || !provider.testMode) {
      throw new Error('Unable to fetch accounts');
    }

    // Return mock account data
    return [
      {
        accountId: `${bankId}_acc_1`,
        accountType: 'checking',
        accountNumber: '****1234',
        balance: 28750.50,
        currency: 'ZAR',
        accountHolder: 'John Doe',
        bank: provider.name,
        lastUpdated: new Date().toISOString()
      },
      {
        accountId: `${bankId}_acc_2`,
        accountType: 'savings',
        accountNumber: '****5678',
        balance: 68500.00,
        currency: 'ZAR',
        accountHolder: 'John Doe',
        bank: provider.name,
        lastUpdated: new Date().toISOString()
      }
    ];
  }

  public async getTransactions(
    bankId: string, 
    accountId: string, 
    token: string,
    fromDate?: string,
    toDate?: string
  ): Promise<Transaction[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    const provider = this.providers.get(bankId);
    if (!provider || !provider.testMode) {
      throw new Error('Unable to fetch transactions');
    }

    // Return mock transaction data
    const mockTransactions: Transaction[] = [
      {
        id: `${accountId}_txn_1`,
        accountId,
        amount: -1250.00,
        description: 'Woolworths - Groceries',
        date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        category: 'Groceries',
        merchant: 'Woolworths',
        reference: 'POS001',
        balance: 28750.50
      },
      {
        id: `${accountId}_txn_2`,
        accountId,
        amount: 45000.00,
        description: 'Salary Deposit - TechCorp',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Income',
        reference: 'SAL001',
        balance: 30000.50
      },
      {
        id: `${accountId}_txn_3`,
        accountId,
        amount: -850.00,
        description: 'Shell Petrol Station',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Transportation',
        merchant: 'Shell',
        reference: 'POS002',
        balance: -14999.50
      }
    ];

    return mockTransactions;
  }

  public async refreshAccountData(
    bankId: string, 
    accountId: string, 
    token: string
  ): Promise<AccountData> {
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const accounts = await this.getAccounts(bankId, token);
    const account = accounts.find(acc => acc.accountId === accountId);
    
    if (!account) {
      throw new Error('Account not found');
    }

    return {
      ...account,
      lastUpdated: new Date().toISOString()
    };
  }

  public getSupportedBanks(): BankingProvider[] {
    return Array.from(this.providers.values());
  }

  public isBankSupported(bankId: string): boolean {
    return this.providers.has(bankId);
  }

  public getBankFeatures(bankId: string): string[] {
    const provider = this.providers.get(bankId);
    return provider?.supportedFeatures || [];
  }
}

// Export singleton instance
export const openBankingAPI = OpenBankingAPI.getInstance();