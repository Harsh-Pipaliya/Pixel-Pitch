// Layout animation: when user presses Enter in the input, move
// the heading to the top-right and glide the input upwards.
document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('.glass-input');
  if (!input) return;

  function triggerLayoutAnimation() {
    if (!document.body.classList.contains('results-active')) {
      document.body.classList.add('results-active');
    }
  }

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      triggerLayoutAnimation();
    }
  });
});

// ==========================================
// 1. THE DATASET (Embedded for stability)
// ==========================================
const APP_DATA = [
  {
    App_Name: "YONO SBI: The Mobile Banking and Lifestyle App",
    Package_Name: "com.sbi.lotusintouch",
    Publisher: "State Bank of India",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "100,000,000+"
  },
  {
    App_Name: "SBI KYC Update - Quick Verify",
    Package_Name: "com.sbi.kyc.verification.update",
    Publisher: "SBI Services Pvt Ltd",
    Status: "Fake",
    Risk_Score: 98,
    Flagged_Reason: "Publisher mismatch; Suspicious 'KYC' keyword",
    Downloads: "500+"
  },
  {
    App_Name: "SBI Account Unblocker",
    Package_Name: "com.support.sbi.unblock",
    Publisher: "Quick Helpdesk",
    Status: "Fake",
    Risk_Score: 95,
    Flagged_Reason: "Publisher mismatch; High-risk 'Unblock' keyword",
    Downloads: "100+"
  },
  {
    App_Name: "HDFC Bank MobileBanking",
    Package_Name: "com.snapwork.hdfc",
    Publisher: "HDFC Bank Ltd.",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "50,000,000+"
  },
  {
    App_Name: "HDFC Quick Support & Loans",
    Package_Name: "com.hdfc.loan.assist.quick",
    Publisher: "HDFC Loan Dept",
    Status: "Fake",
    Risk_Score: 88,
    Flagged_Reason: "Unverified Publisher; Predatory Loan pattern",
    Downloads: "1,000+"
  },
  {
    App_Name: "HDFC Netbanking Activator",
    Package_Name: "net.web.hdfc.activator",
    Publisher: "Web Solutions",
    Status: "Fake",
    Risk_Score: 92,
    Flagged_Reason: "Package name anomaly; Unauthorized wrapper",
    Downloads: "50+"
  },
  {
    App_Name: "iMobile Pay by ICICI Bank",
    Package_Name: "com.csam.icici.bank.imobile",
    Publisher: "ICICI Bank Ltd.",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "50,000,000+"
  },
  {
    App_Name: "ICICI Rewards Redemption",
    Package_Name: "com.icici.points.redeem.offer",
    Publisher: "ICICI Promo Offer",
    Status: "Fake",
    Risk_Score: 92,
    Flagged_Reason: "Suspicious 'Rewards' keyword; Phishing risk",
    Downloads: "100+"
  },
  {
    App_Name: "ICICI KYC Suspended Fix",
    Package_Name: "com.urgent.kyc.icici",
    Publisher: "KYC Support Team",
    Status: "Fake",
    Risk_Score: 99,
    Flagged_Reason: "Urgency keyword 'Suspended'; Publisher mismatch",
    Downloads: "10+"
  },
  {
    App_Name: "Axis Mobile",
    Package_Name: "com.axis.mobile",
    Publisher: "Axis Bank Ltd.",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "50,000,000+"
  },
  {
    App_Name: "Ax1s Bank Customer Care",
    Package_Name: "com.ax1s.support.chat",
    Publisher: "Ax1s Helpdesk",
    Status: "Fake",
    Risk_Score: 98,
    Flagged_Reason: "Typosquatting ('1' vs 'i'); Phishing risk",
    Downloads: "500+"
  },
  {
    App_Name: "Kotak-811 & Mobile Banking",
    Package_Name: "com.msf.kbank.mobile",
    Publisher: "Kotak Mahindra Bank Ltd.",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "50,000,000+"
  },
  {
    App_Name: "Kotak 811 Zero Balance Open",
    Package_Name: "com.affiliate.kotak.open",
    Publisher: "Affiliate Marketing Hub",
    Status: "Fake",
    Risk_Score: 85,
    Flagged_Reason: "Unauthorized affiliate app; Publisher mismatch",
    Downloads: "10,000+"
  },
  {
    App_Name: "PNB One",
    Package_Name: "com.pnb.one",
    Publisher: "Punjab National Bank",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "10,000,000+"
  },
  {
    App_Name: "PNB Passbook Update",
    Package_Name: "com.pnb.passbook.update.new",
    Publisher: "Dev PNB Helpers",
    Status: "Fake",
    Risk_Score: 90,
    Flagged_Reason: "Fake Update mechanism; Publisher mismatch",
    Downloads: "1,000+"
  },
  {
    App_Name: "bob World",
    Package_Name: "com.bankofbaroda.mconnect",
    Publisher: "Bank of Baroda",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "50,000,000+"
  },
  {
    App_Name: "bob World Login Helper",
    Package_Name: "com.guide.bob.world.login",
    Publisher: "Guide Apps 2024",
    Status: "Fake",
    Risk_Score: 75,
    Flagged_Reason: "Guide disguised as app; Adware risk",
    Downloads: "5,000+"
  },
  {
    App_Name: "Paytm: Secure UPI Payments",
    Package_Name: "net.one97.paytm",
    Publisher: "Paytm - One97 Communications Ltd.",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "500,000,000+"
  },
  {
    App_Name: "Paytm Cash-back Offer 2025",
    Package_Name: "net.paytm.offer.cashback.win",
    Publisher: "Paytm Promo",
    Status: "Fake",
    Risk_Score: 99,
    Flagged_Reason: "Suspicious 'Cashback' keyword; Scam pattern",
    Downloads: "200+"
  },
  {
    App_Name: "Paytm KYC Suspended",
    Package_Name: "com.paytm.block.verify",
    Publisher: "Service Center",
    Status: "Fake",
    Risk_Score: 96,
    Flagged_Reason: "Fear-tactic keyword 'Suspended'; Publisher mismatch",
    Downloads: "100+"
  },
  {
    App_Name: "PhonePe UPI, Payment, Recharge",
    Package_Name: "com.phonepe.app",
    Publisher: "PhonePe",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "500,000,000+"
  },
  {
    App_Name: "PhonePe Wallet Upgrade",
    Package_Name: "com.phonepe.wallet.kyc",
    Publisher: "PhonePe Updates",
    Status: "Fake",
    Risk_Score: 85,
    Flagged_Reason: "Package name anomaly; Publisher mismatch",
    Downloads: "1,000+"
  },
  {
    App_Name: "Google Pay: Secure UPI payment",
    Package_Name: "com.google.android.apps.nbu.paisa.user",
    Publisher: "Google LLC",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "1,000,000,000+"
  },
  {
    App_Name: "GPay Scratch Card Generator",
    Package_Name: "com.luck.gpay.scratch.win",
    Publisher: "Lucky Apps",
    Status: "Fake",
    Risk_Score: 95,
    Flagged_Reason: "Gambling pattern; Brand impersonation",
    Downloads: "10,000+"
  },
  {
    App_Name: "Canara ai1 - Mobile Banking",
    Package_Name: "com.canarabank.mobility",
    Publisher: "Canara Bank",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "10,000,000+"
  },
  {
    App_Name: "Canara Debit Card Unblock",
    Package_Name: "com.canara.card.support",
    Publisher: "Card Services",
    Status: "Fake",
    Risk_Score: 94,
    Flagged_Reason: "High-risk 'Unblock' keyword; Phishing",
    Downloads: "50+"
  },
  {
    App_Name: "Union Bank Vyom",
    Package_Name: "com.infrasofttech.unionbank",
    Publisher: "Union Bank of India",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "10,000,000+"
  },
  {
    App_Name: "Union Vyom Update Manager",
    Package_Name: "com.union.vyom.update",
    Publisher: "Soft Tech Updates",
    Status: "Fake",
    Risk_Score: 89,
    Flagged_Reason: "Fake System Update; Publisher mismatch",
    Downloads: "200+"
  },
  {
    App_Name: "IDFC FIRST Bank Mobile Banking",
    Package_Name: "com.idfcfirstbank.optimus",
    Publisher: "IDFC FIRST Bank",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "10,000,000+"
  },
  {
    App_Name: "IDFC Personal Loan Instant",
    Package_Name: "com.loan.instant.idfc",
    Publisher: "Quick Money Lenders",
    Status: "Fake",
    Risk_Score: 91,
    Flagged_Reason: "Predatory Loan; Publisher mismatch",
    Downloads: "5,000+"
  },
  {
    App_Name: "IndusMobile",
    Package_Name: "com.mgs.indusindbank",
    Publisher: "IndusInd Bank",
    Status: "Legit",
    Risk_Score: 0,
    Flagged_Reason: "None",
    Downloads: "5,000,000+"
  },
  {
    App_Name: "Indusind Credit Card Apply",
    Package_Name: "com.apply.credit.indus",
    Publisher: "Credit Agents",
    Status: "Fake",
    Risk_Score: 80,
    Flagged_Reason: "Data harvesting risk; Publisher mismatch",
    Downloads: "1,000+"
  }
];

// ==========================================
// 2. DOM ELEMENTS & LISTENERS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('.glass-input');
  const tableBody = document.querySelector('.results-table tbody');
  
  if (!input || !tableBody) return;

  // Function to transition layout (Animation)
  function triggerLayoutAnimation() {
    if (!document.body.classList.contains('results-active')) {
      document.body.classList.add('results-active');
    }
  }

  // Function to Generate Takedown Report (The "Action" Button)
  window.generateTakedown = (packageName) => {
    const app = APP_DATA.find(a => a.Package_Name === packageName);
    if (!app) return;

    const emailBody = `
To: Google Play Support (takedowns@google.com)
Subject: Urgent: IP Infringement Report - ${app.Package_Name}

Dear Support Team,

I am reporting a counterfeit application that infringes on our brand rights.

Offending App: ${app.App_Name}
Package ID: ${app.Package_Name}
Publisher: ${app.Publisher}
Reason: ${app.Flagged_Reason}
Risk Score: ${app.Risk_Score}/100

Please remove this application immediately.

Sincerely,
Brand Protection Team
    `;
    
    // In a real app, this would open a mail client or download a PDF
    alert("Takedown Report Generated!\n\n" + emailBody);
  };

  // Function to Render Results
  function performSearch(query) {
    // 1. Clear current table
    tableBody.innerHTML = '';

    // 2. Filter Data
    // We look for the query inside the App_Name (Case Insensitive)
    const filteredApps = APP_DATA.filter(app => 
      app.App_Name.toLowerCase().includes(query.toLowerCase())
    );

    // 3. Handle No Results
    if (filteredApps.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; opacity:0.7;">
            No apps found matching "${query}"
          </td>
        </tr>`;
      return;
    }

    // 4. Build Rows
    filteredApps.forEach(app => {
      const isFake = app.Status === 'Fake';
      
      // Styling for Risk Score
      const scoreColor = isFake ? '#ff4d4d' : '#4dff88'; // Red or Green
      const scoreText = isFake ? 'CRITICAL' : 'SAFE';

      // Action Button Logic
      let actionHtml = '';
      if (isFake) {
        actionHtml = `
          <button 
            onclick="generateTakedown('${app.Package_Name}')"
            style="background: #ff4d4d; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: bold;">
            REPORT 🚨
          </button>`;
      } else {
        actionHtml = `<span style="color: #4dff88;">Verified ✅</span>`;
      }

      const row = `
        <tr>
          <td>
            <strong>${app.App_Name}</strong><br>
            <span style="font-size:0.85em; opacity:0.7;">${app.Package_Name}</span>
          </td>
          <td>${app.Publisher}</td>
          <td>${app.Downloads}</td>
          <td style="color:${scoreColor}; font-weight:bold;">
            ${app.Risk_Score}/100<br>
            <span style="font-size:0.8em;">${scoreText}</span>
          </td>
          <td>${app.Flagged_Reason}</td>
          <td>${actionHtml}</td>
        </tr>
      `;
      
      tableBody.innerHTML += row;
    });
  }

  // Event Listener for "Enter" key
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      triggerLayoutAnimation();
      
      const query = input.value.trim();
      if (query) {
        performSearch(query);
      }
    }
  });
});