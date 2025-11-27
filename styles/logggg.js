// DOM Elements
        const loadingScreen = document.getElementById('loading-screen');
        const authButtons = document.getElementById('auth-buttons');
        const userInfo = document.getElementById('user-info');
        const usernameDisplay = document.getElementById('username-display');
        const loginBtn = document.getElementById('login-btn');
        const logoutBtn = document.getElementById('logout-btn');
        const registerBtn = document.getElementById('register-btn');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const loginFormElement = document.getElementById('login-form-element');
        const registerFormElement = document.getElementById('register-form-element');
        const dashboard = document.getElementById('dashboard');
        const operations = document.getElementById('operations');
        const primaryBalance = document.getElementById('primary-balance');
        const savingsBalance = document.getElementById('savings-balance');
        const eWalletBalance = document.getElementById('e-wallet-balance');
        const transactionList = document.getElementById('transaction-list');
        const walletTransactions = document.getElementById('wallet-transactions');
        const actionButtons = document.querySelectorAll('.action-btn');
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        const transferForm = document.getElementById('transfer-form');
        const depositForm = document.getElementById('deposit-form');
        const withdrawForm = document.getElementById('withdraw-form');
        const addToWalletBtn = document.getElementById('add-to-wallet');
        const withdrawFromWalletBtn = document.getElementById('withdraw-from-wallet');
        const walletAmountInput = document.getElementById('wallet-amount');
        const notification = document.getElementById('notification');
        const currentDateElement = document.getElementById('current-date');
        const passwordStrength = document.getElementById('password-strength');
        const regPassword = document.getElementById('reg-password');

        // User accounts storage
        let userAccounts = {};

        // Default user data template
        const defaultUserData = {
            isLoggedIn: false,
            username: '',
            email: '',
            fullName: '',
            primaryAccount: 5250.75,
            savingsAccount: 12480.50,
            eWallet: 350.00,
            transactions: [
                { type: 'income', title: 'Salary Deposit', date: 'June 5, 2023', amount: 3500.00 },
                { type: 'expense', title: 'Supermarket', date: 'June 3, 2023', amount: 185.30 },
                { type: 'expense', title: 'Mortgage Payment', date: 'June 1, 2023', amount: 1250.00 }
            ],
            walletTransactions: [
                { type: 'income', title: 'Added from Primary', date: 'June 2, 2023', amount: 200.00 },
                { type: 'expense', title: 'Online Purchase', date: 'May 28, 2023', amount: 45.50 }
            ]
        };
        

        // Check if user is already logged in (from localStorage)
        function checkLoginStatus() {
            const savedUserAccounts = localStorage.getItem('nexusBankingAccounts');
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            
            if (savedUserAccounts) {
                userAccounts = JSON.parse(savedUserAccounts);
            }
            
            if (savedCurrentUser) {
                const currentUser = JSON.parse(savedCurrentUser);
                if (currentUser.isLoggedIn && userAccounts[currentUser.username]) {
                    showDashboard();
                    updateUI(currentUser);
                }
            }
        }

        // Show notification
        function showNotification(message, type = 'info') {
            notification.textContent = message;
            notification.className = `notification ${type} show`;
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Update UI with user data
        function updateUI(userData) {
            usernameDisplay.textContent = userData.username;
            primaryBalance.textContent = `$${userData.primaryAccount.toFixed(2)}`;
            savingsBalance.textContent = `$${userData.savingsAccount.toFixed(2)}`;
            eWalletBalance.textContent = `$${userData.eWallet.toFixed(2)}`;
            
            // Update transactions
            updateTransactionList(userData);
            
            // Update current date
            const now = new Date();
            currentDateElement.textContent = now.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }

        // Update transaction lists
        function updateTransactionList(userData) {
            // Clear existing transactions
            transactionList.innerHTML = '';
            walletTransactions.innerHTML = '';
            
            // Add transactions to main list
            userData.transactions.forEach(transaction => {
                const transactionItem = document.createElement('div');
                transactionItem.className = 'transaction-item';
                
                transactionItem.innerHTML = `
                    <div class="transaction-info">
                        <div class="transaction-icon ${transaction.type}">
                            <i class="fas fa-arrow-${transaction.type === 'income' ? 'down' : 'up'}"></i>
                        </div>
                        <div class="transaction-details">
                            <h4>${transaction.title}</h4>
                            <p>${transaction.date}</p>
                        </div>
                    </div>
                    <div class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </div>
                `;
                
                transactionList.appendChild(transactionItem);
            });
            
            // Add transactions to wallet list
            userData.walletTransactions.forEach(transaction => {
                const transactionItem = document.createElement('div');
                transactionItem.className = 'transaction-item';
                
                transactionItem.innerHTML = `
                    <div class="transaction-info">
                        <div class="transaction-icon ${transaction.type}">
                            <i class="fas fa-arrow-${transaction.type === 'income' ? 'down' : 'up'}"></i>
                        </div>
                        <div class="transaction-details">
                            <h4>${transaction.title}</h4>
                            <p>${transaction.date}</p>
                        </div>
                    </div>
                    <div class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </div>
                `;
                
                walletTransactions.appendChild(transactionItem);
            });
        }

        // Show dashboard
        function showDashboard() {
            loginForm.style.display = 'none';
            registerForm.style.display = 'none';
            dashboard.style.display = 'block';
            operations.style.display = 'block';
            authButtons.style.display = 'none';
            userInfo.style.display = 'flex';
        }

       
 // Show login form
        function showLoginForm() {
            dashboard.style.display = 'none';
            operations.style.display = 'none';
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            authButtons.style.display = 'flex';
            userInfo.style.display = 'none';
        }



        // Show register form
        
        function showRegisterForm() {
            dashboard.style.display = 'none';
            operations.style.display = 'none';
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            authButtons.style.display = 'flex';
            userInfo.style.display = 'none';
        }

        // Check password strength
        function checkPasswordStrength(password) {
            let strength = 0;
            
            if (password.length >= 8) strength++;
            if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
            if (password.match(/\d/)) strength++;
            if (password.match(/[^a-zA-Z\d]/)) strength++;
            
            return strength;
        }

        // Update password strength indicator
        function updatePasswordStrength() {
            const password = regPassword.value;
            const strength = checkPasswordStrength(password);
            
            passwordStrength.className = 'password-strength';
            
            if (password.length > 0) {
                if (strength <= 2) {
                    passwordStrength.classList.add('strength-weak');
                } else if (strength === 3) {
                    passwordStrength.classList.add('strength-medium');
                } else {
                    passwordStrength.classList.add('strength-strong');
                }
            }
        }

        // Handle registration
        function handleRegistration(event) {
            event.preventDefault();
            
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;
            const fullName = document.getElementById('reg-fullname').value;
            
            // Validation
            if (!username || !email || !password || !confirmPassword || !fullName) {
                showNotification('Please fill all fields', 'error');
                return;
            }
            
            if (userAccounts[username]) {
                showNotification('Username already exists', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters', 'error');
                return;
            }
            
            // Create new user account
            const newUser = {...defaultUserData};
            newUser.username = username;
            newUser.email = email;
            newUser.fullName = fullName;
            newUser.isLoggedIn = true;
            
            // Save to accounts
            userAccounts[username] = {
                password: password,
                userData: newUser
            };
            
            // Save to localStorage
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(newUser));
            
            showDashboard();
            updateUI(newUser);
            showNotification('Account created successfully!', 'success');
            
            // Clear form
            registerFormElement.reset();
            passwordStrength.className = 'password-strength';
        }

        // Handle login
        function handleLogin(event) {
            event.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (username && password) {
                if (userAccounts[username] && userAccounts[username].password === password) {
                    const userData = {...userAccounts[username].userData};
                    userData.isLoggedIn = true;
                    
                    // Update current user
                    localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(userData));
                    
                    showDashboard();
                    updateUI(userData);
                    showNotification('Login successful!', 'success');
                    
                    // Clear form
                    loginFormElement.reset();
                } else {
                    showNotification('Invalid username or password', 'error');
                }
            } else {
                showNotification('Please enter both username and password', 'error');
            }
        }

        // Handle logout
        function handleLogout() {
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (savedCurrentUser) {
                const currentUser = JSON.parse(savedCurrentUser);
                currentUser.isLoggedIn = false;
                localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            }
            
            showLoginForm();
            showNotification('You have been logged out', 'info');
        }

        // Handle banking operations
        function handleTransfer(event) {
            event.preventDefault();
            
            const fromAccount = document.getElementById('from-account').value;
            const toAccount = document.getElementById('to-account').value;
            const amount = parseFloat(document.getElementById('transfer-amount').value);
            const notes = document.getElementById('transfer-notes').value;
            
            if (!fromAccount || !toAccount || !amount) {
                showNotification('Please fill all required fields', 'error');
                return;
            }
            
            if (amount <= 0) {
                showNotification('Amount must be greater than 0', 'error');
                return;
            }
            
            // Get current user data
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (!savedCurrentUser) return;
            
            const currentUser = JSON.parse(savedCurrentUser);
            
            // Check if sufficient funds
            if (fromAccount === 'primary' && amount > currentUser.primaryAccount) {
                showNotification('Insufficient funds in primary account', 'error');
                return;
            }
            
            if (fromAccount === 'savings' && amount > currentUser.savingsAccount) {
                showNotification('Insufficient funds in savings account', 'error');
                return;
            }
            
            // Perform transfer
            if (fromAccount === 'primary') {
                currentUser.primaryAccount -= amount;
            } else {
                currentUser.savingsAccount -= amount;
            }
            
            // Add transaction record
            const now = new Date();
            const transactionDate = now.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            currentUser.transactions.unshift({
                type: 'expense',
                title: `Transfer to ${toAccount}`,
                date: transactionDate,
                amount: amount
            });
            
            // Update user data
            userAccounts[currentUser.username].userData = currentUser;
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            
            // Update UI
            updateUI(currentUser);
            showNotification(`Successfully transferred $${amount.toFixed(2)}`, 'success');
            
            // Reset form
            transferForm.reset();
        }

        function handleDeposit(event) {
            event.preventDefault();
            
            const toAccount = document.getElementById('deposit-account').value;
            const amount = parseFloat(document.getElementById('deposit-amount').value);
            const method = document.getElementById('deposit-method').value;
            
            if (!toAccount || !amount || !method) {
                showNotification('Please fill all required fields', 'error');
                return;
            }
            
            if (amount <= 0) {
                showNotification('Amount must be greater than 0', 'error');
                return;
            }
            
            // Get current user data
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (!savedCurrentUser) return;
            
            const currentUser = JSON.parse(savedCurrentUser);
            
            // Perform deposit
            if (toAccount === 'primary') {
                currentUser.primaryAccount += amount;
            } else {
                currentUser.savingsAccount += amount;
            }
            
            // Add transaction record
            const now = new Date();
            const transactionDate = now.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            currentUser.transactions.unshift({
                type: 'income',
                title: `Deposit via ${method}`,
                date: transactionDate,
                amount: amount
            });
            
            // Update user data
            userAccounts[currentUser.username].userData = currentUser;
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            
            // Update UI
            updateUI(currentUser);
            showNotification(`Successfully deposited $${amount.toFixed(2)}`, 'success');
            
            // Reset form
            depositForm.reset();
        }

        function handleWithdraw(event) {
            event.preventDefault();
            
            const fromAccount = document.getElementById('withdraw-account').value;
            const amount = parseFloat(document.getElementById('withdraw-amount').value);
            const method = document.getElementById('withdraw-method').value;
            
            if (!fromAccount || !amount || !method) {
                showNotification('Please fill all required fields', 'error');
                return;
            }
            
            if (amount <= 0) {
                showNotification('Amount must be greater than 0', 'error');
                return;
            }
            
            // Get current user data
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (!savedCurrentUser) return;
            
            const currentUser = JSON.parse(savedCurrentUser);
            
            // Check if sufficient funds
            if (fromAccount === 'primary' && amount > currentUser.primaryAccount) {
                showNotification('Insufficient funds in primary account', 'error');
                return;
            }
            
            if (fromAccount === 'savings' && amount > currentUser.savingsAccount) {
                showNotification('Insufficient funds in savings account', 'error');
                return;
            }
            
            // Perform withdrawal
            if (fromAccount === 'primary') {
                currentUser.primaryAccount -= amount;
            } else {
                currentUser.savingsAccount -= amount;
            }
            
            // Add transaction record
            const now = new Date();
            const transactionDate = now.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            currentUser.transactions.unshift({
                type: 'expense',
                title: `Withdrawal via ${method}`,
                date: transactionDate,
                amount: amount
            });
            
            // Update user data
            userAccounts[currentUser.username].userData = currentUser;
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            
            // Update UI
            updateUI(currentUser);
            showNotification(`Successfully withdrew $${amount.toFixed(2)}`, 'success');
            
            // Reset form
            withdrawForm.reset();
        }

        function handleAddToWallet() {
            const amount = parseFloat(walletAmountInput.value);
            
            if (!amount || amount <= 0) {
                showNotification('Please enter a valid amount', 'error');
                return;
            }
            
            // Get current user data
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (!savedCurrentUser) return;
            
            const currentUser = JSON.parse(savedCurrentUser);
            
            if (amount > currentUser.primaryAccount) {
                showNotification('Insufficient funds in primary account', 'error');
                return;
            }
            
            // Perform transfer to wallet
            currentUser.primaryAccount -= amount;
            currentUser.eWallet += amount;
            
            // Add transaction records
            const now = new Date();
            const transactionDate = now.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            currentUser.transactions.unshift({
                type: 'expense',
                title: 'Transfer to E-Wallet',
                date: transactionDate,
                amount: amount
            });
            
            currentUser.walletTransactions.unshift({
                type: 'income',
                title: 'Added from Primary',
                date: transactionDate,
                amount: amount
            });
            
            // Update user data
            userAccounts[currentUser.username].userData = currentUser;
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            
            // Update UI
            updateUI(currentUser);
            showNotification(`Successfully added $${amount.toFixed(2)} to E-Wallet`, 'success');
            
            // Reset input
            walletAmountInput.value = '';
        }

        function handleWithdrawFromWallet() {
            const amount = parseFloat(walletAmountInput.value);
            
            if (!amount || amount <= 0) {
                showNotification('Please enter a valid amount', 'error');
                return;
            }
            
            // Get current user data
            const savedCurrentUser = localStorage.getItem('nexusBankingCurrentUser');
            if (!savedCurrentUser) return;
            
            const currentUser = JSON.parse(savedCurrentUser);
            
            if (amount > currentUser.eWallet) {
                showNotification('Insufficient funds in E-Wallet', 'error');
                return;
            }
            
            // Perform transfer from wallet
            currentUser.eWallet -= amount;
            currentUser.primaryAccount += amount;
            
            // Add transaction records
            const now = new Date();
            const transactionDate = now.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            currentUser.transactions.unshift({
                type: 'income',
                title: 'Transfer from E-Wallet',
                date: transactionDate,
                amount: amount
            });
            
            currentUser.walletTransactions.unshift({
                type: 'expense',
                title: 'Withdrawn to Primary',
                date: transactionDate,
                amount: amount
            });
            
            // Update user data
            userAccounts[currentUser.username].userData = currentUser;
            localStorage.setItem('nexusBankingAccounts', JSON.stringify(userAccounts));
            localStorage.setItem('nexusBankingCurrentUser', JSON.stringify(currentUser));
            
            // Update UI
            updateUI(currentUser);
            showNotification(`Successfully withdrew $${amount.toFixed(2)} from E-Wallet`, 'success');
            
            // Reset input
            walletAmountInput.value = '';
        }

        // Switch tabs
        function switchTab(event) {
            const targetTab = event.target.getAttribute('data-tab');
            
            // Update tab buttons
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            // Update tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${targetTab}-tab`).classList.add('active');
            
            // Update operation title
            const operationTitle = document.getElementById('operation-title');
            switch(targetTab) {
                case 'transfer':
                    operationTitle.textContent = 'Transfer Money';
                    break;
                case 'deposit':
                    operationTitle.textContent = 'Deposit Funds';
                    break;
                case 'withdraw':
                    operationTitle.textContent = 'Withdraw Funds';
                    break;
                case 'e-wallet':
                    operationTitle.textContent = 'E-Wallet Management';
                    break;
            }
        }

        // Handle quick action buttons
        function handleQuickAction(event) {
            const operation = event.currentTarget.getAttribute('data-operation');
            
            // Switch to corresponding tab
            tabButtons.forEach(btn => {
                if (btn.getAttribute('data-tab') === operation) {
                    btn.click();
                }
            });
            
            // Scroll to operations section
            operations.scrollIntoView({ behavior: 'smooth' });
        }

        // Initialize the application
        function init() {
            // Hide loading screen after 2 seconds
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 2000);
            
            // Check login status
            checkLoginStatus();
            
            // Event listeners
            loginBtn.addEventListener('click', showLoginForm);
            registerBtn.addEventListener('click', showRegisterForm);
            
            logoutBtn.addEventListener('click', handleLogout);
            
            loginFormElement.addEventListener('submit', handleLogin);
            registerFormElement.addEventListener('submit', handleRegistration);
            
            // Password strength indicator
            regPassword.addEventListener('input', updatePasswordStrength);
            
            // Form navigation
            document.getElementById('show-register').addEventListener('click', (e) => {
                e.preventDefault();
                showRegisterForm();
            });
            
            document.getElementById('show-login').addEventListener('click', (e) => {
                e.preventDefault();
                showLoginForm();
            });
            
            // Banking operations
            transferForm.addEventListener('submit', handleTransfer);
            depositForm.addEventListener('submit', handleDeposit);
            withdrawForm.addEventListener('submit', handleWithdraw);
            
            addToWalletBtn.addEventListener('click', handleAddToWallet);
            withdrawFromWalletBtn.addEventListener('click', handleWithdrawFromWallet);
            
            tabButtons.forEach(btn => {
                btn.addEventListener('click', switchTab);
            });
            
            actionButtons.forEach(btn => {
                btn.addEventListener('click', handleQuickAction);
            });
            
            // Open account button
            document.getElementById('open-account-btn').addEventListener('click', () => {
                showRegisterForm();
                registerForm.scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Start the application when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
         // Simple interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            // Add hover effect to service cards
            const serviceCards = document.querySelectorAll('.service-card');
            
            serviceCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Button click effects
            const buttons = document.querySelectorAll('.btn');
            
            buttons.forEach(button => {
                button.addEventListener('click', function() {
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
            
            // Simple animation on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);
            
            // Observe service cards and offer cards
            const animatedElements = document.querySelectorAll('.service-card, .offer-card');
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(el);
            });
        });
     
        // Simple interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            // Add hover effect to cards
            const cards = document.querySelectorAll('.mv-card, .value-card, .team-member');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = this.classList.contains('team-member') ? 'translateY(-10px)' : 'translateY(-5px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Button click effects
            const buttons = document.querySelectorAll('.btn');
            
            buttons.forEach(button => {
                button.addEventListener('click', function() {
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
            
            // Simple animation on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);
            
            // Observe animated elements
            const animatedElements = document.querySelectorAll('.mv-card, .value-card, .team-member, .stat-card');
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(el);
            });
        });
        
        // Form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you within 24 hours.');
            this.reset();
        });

        // FAQ functionality
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                item.classList.toggle('active');
                
                // Rotate icon
                const icon = question.querySelector('i');
                if (item.classList.contains('active')) {
                    icon.style.transform = 'rotate(180deg)';
                } else {
                    icon.style.transform = 'rotate(0deg)';
                }
            });
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        // Add click effects to social icons
        document.querySelectorAll('.social-icon, .social-link').forEach(icon => {
            icon.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add CSS for ripple effect
        const style = document.createElement('style');
        style.textContent = `
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(2.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

            

            