/**
 * USSD Menu Handler for AgriFinance
 * Provides offline access to key features via USSD
 */

class USSDHandler {
  constructor() {
    this.sessions = new Map(); // In production, use Redis or database
  }

  /**
   * Main USSD handler
   * @param {Object} params - USSD request parameters
   * @returns {Object} USSD response
   */
  async handleRequest(params) {
    const { sessionId, serviceCode, phoneNumber, text } = params;
    
    // Get or create session
    let session = this.sessions.get(sessionId) || {
      phoneNumber,
      stage: 'main',
      data: {}
    };
    
    // Parse user input
    const inputs = text.split('*').filter(i => i);
    const lastInput = inputs[inputs.length - 1] || '';
    
    // Handle based on stage
    let response;
    
    if (text === '') {
      // First request - show main menu
      response = this.mainMenu();
    } else {
      response = await this.processInput(session, lastInput, inputs);
    }
    
    // Save session
    this.sessions.set(sessionId, session);
    
    return response;
  }

  /**
   * Main menu
   */
  mainMenu() {
    return {
      type: 'CON',
      message: `Welcome to AgriFinance
1. Check Loan Status
2. Make Repayment
3. View Credit Score
4. Weather Forecast
5. Market Prices
6. Apply for Loan
7. Help & Support`
    };
  }

  /**
   * Process user input based on current stage
   */
  async processInput(session, input, allInputs) {
    const level = allInputs.length;
    
    // Level 1 - Main menu selection
    if (level === 1) {
      switch (input) {
        case '1':
          return this.checkLoanStatus(session);
        case '2':
          return this.makeRepayment(session);
        case '3':
          return this.viewCreditScore(session);
        case '4':
          return this.weatherForecast(session);
        case '5':
          return this.marketPrices(session);
        case '6':
          return this.applyForLoan(session);
        case '7':
          return this.helpSupport(session);
        default:
          return {
            type: 'END',
            message: 'Invalid option. Please try again.'
          };
      }
    }
    
    // Handle sub-menus based on session stage
    return this.handleSubMenu(session, input, allInputs);
  }

  /**
   * Check loan status
   */
  async checkLoanStatus(session) {
    // In production, fetch from database
    const mockLoan = {
      id: 'LN001',
      amount: 50000,
      balance: 20000,
      nextPayment: 5000,
      dueDate: '2025-11-05'
    };
    
    return {
      type: 'END',
      message: `Loan Status:
ID: ${mockLoan.id}
Amount: KES ${mockLoan.amount}
Balance: KES ${mockLoan.balance}
Next Payment: KES ${mockLoan.nextPayment}
Due: ${mockLoan.dueDate}`
    };
  }

  /**
   * Make repayment
   */
  async makeRepayment(session) {
    session.stage = 'repayment';
    
    return {
      type: 'CON',
      message: `Enter amount to repay (KES):`
    };
  }

  /**
   * View credit score
   */
  async viewCreditScore(session) {
    // In production, fetch from AI service
    const mockScore = {
      score: 75,
      rating: 'Good',
      maxLoan: 100000
    };
    
    return {
      type: 'END',
      message: `Credit Score:
Score: ${mockScore.score}/100
Rating: ${mockScore.rating}
Max Loan Eligible: KES ${mockScore.maxLoan}

Improve your score by:
- Timely repayments
- Better yields
- Farm improvements`
    };
  }

  /**
   * Weather forecast
   */
  async weatherForecast(session) {
    // In production, fetch from weather API
    const mockWeather = {
      today: 'Partly cloudy, 24°C',
      tomorrow: 'Rain expected, 22°C',
      advice: 'Good conditions for planting'
    };
    
    return {
      type: 'END',
      message: `Weather Forecast:
Today: ${mockWeather.today}
Tomorrow: ${mockWeather.tomorrow}

Advice: ${mockWeather.advice}`
    };
  }

  /**
   * Market prices
   */
  async marketPrices(session) {
    session.stage = 'market_prices';
    
    return {
      type: 'CON',
      message: `Select crop:
1. Maize
2. Wheat
3. Beans
4. Potatoes
5. Tea
6. Coffee`
    };
  }

  /**
   * Apply for loan
   */
  async applyForLoan(session) {
    session.stage = 'loan_application';
    session.data.step = 1;
    
    return {
      type: 'CON',
      message: `Loan Application
Enter loan amount (KES):`
    };
  }

  /**
   * Help and support
   */
  helpSupport(session) {
    return {
      type: 'END',
      message: `AgriFinance Support:
Call: 0800-AGRI-FIN
SMS: 20560
Email: help@agrifinance.co.ke
Web: agrifinance.co.ke

Available 24/7`
    };
  }

  /**
   * Handle sub-menu navigation
   */
  async handleSubMenu(session, input, allInputs) {
    switch (session.stage) {
      case 'repayment':
        return this.processRepayment(session, input);
      
      case 'market_prices':
        return this.showMarketPrice(session, input);
      
      case 'loan_application':
        return this.processLoanApplication(session, input, allInputs);
      
      default:
        return this.mainMenu();
    }
  }

  /**
   * Process repayment amount
   */
  async processRepayment(session, amount) {
    const numAmount = parseInt(amount);
    
    if (isNaN(numAmount) || numAmount <= 0) {
      return {
        type: 'END',
        message: 'Invalid amount. Please try again.'
      };
    }
    
    // In production, initiate M-Pesa STK push
    return {
      type: 'END',
      message: `Repayment initiated!
Amount: KES ${numAmount}
Check your phone for M-Pesa prompt.`
    };
  }

  /**
   * Show market price for selected crop
   */
  showMarketPrice(session, cropOption) {
    const crops = {
      '1': { name: 'Maize', price: 45, location: 'Nairobi' },
      '2': { name: 'Wheat', price: 55, location: 'Nakuru' },
      '3': { name: 'Beans', price: 120, location: 'Kitale' },
      '4': { name: 'Potatoes', price: 35, location: 'Molo' },
      '5': { name: 'Tea', price: 60, location: 'Kericho' },
      '6': { name: 'Coffee', price: 150, location: 'Kiambu' }
    };
    
    const crop = crops[cropOption];
    
    if (!crop) {
      return {
        type: 'END',
        message: 'Invalid selection.'
      };
    }
    
    return {
      type: 'END',
      message: `Market Price:
Crop: ${crop.name}
Price: KES ${crop.price}/kg
Location: ${crop.location}
Updated: Today

Sell now? Call our buyers:
0700-AGRI-MARKET`
    };
  }

  /**
   * Process loan application flow
   */
  async processLoanApplication(session, input, allInputs) {
    const step = allInputs.length - 1;
    
    switch (step) {
      case 1:
        // Received amount
        session.data.amount = parseInt(input);
        return {
          type: 'CON',
          message: `Enter farm size (acres):`
        };
      
      case 2:
        // Received farm size
        session.data.farmSize = parseFloat(input);
        return {
          type: 'CON',
          message: `Select crop:
1. Maize
2. Wheat
3. Beans
4. Mixed farming`
        };
      
      case 3:
        // Received crop type
        const crops = ['Maize', 'Wheat', 'Beans', 'Mixed farming'];
        session.data.crop = crops[parseInt(input) - 1];
        
        return {
          type: 'END',
          message: `Application Submitted!
Amount: KES ${session.data.amount}
Farm: ${session.data.farmSize} acres
Crop: ${session.data.crop}

We'll review and contact you within 24 hours. Check SMS for updates.`
        };
      
      default:
        return this.mainMenu();
    }
  }

  /**
   * Format USSD response for Africa's Talking
   */
  formatResponse(response) {
    if (response.type === 'CON') {
      return `CON ${response.message}`;
    } else {
      return `END ${response.message}`;
    }
  }
}

// Export singleton instance
const ussdHandler = new USSDHandler();

module.exports = {
  handleUSSD: (params) => ussdHandler.handleRequest(params),
  formatResponse: (response) => ussdHandler.formatResponse(response)
};
