function loginUser(event) {
    event.preventDefault(); // prevent form from submitting normally

    // Get input values
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // For demo purposes, we'll accept any email/password
    // Replace with real authentication if needed
    if (email && password) {
        // Redirect to another page, e.g., dashboard.html
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter email and password.");
    }

    return false; // prevent default form submission
}

       
       
       
       
       
       
       // Tab functionality for services section
        document.addEventListener('DOMContentLoaded', function() {
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.services-content');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons and contents
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabContents.forEach(c => c.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Show corresponding content
                    const tabId = this.getAttribute('data-tab');
                    document.getElementById(`${tabId}-tab`).classList.add('active');
                });
            });
            
            // Add scroll animations
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                }
            });
            
            // Add hover effect to feature cards
            const featureCards = document.querySelectorAll('.feature-card, .service-card');
            featureCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });
         // Add scroll animations
        document.addEventListener('DOMContentLoaded', function() {
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                }
            });

            // Add hover effect to cards
            const cards = document.querySelectorAll('.mission-card, .value-card, .team-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });

            // Animate stats counter
            const statNumbers = document.querySelectorAll('.stat-number');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        const finalValue = target.textContent;
                        
                        // Remove non-numeric characters for counting
                        let value = finalValue.replace(/[^0-9.]/g, '');
                        if (value.includes('.')) {
                            value = parseFloat(value);
                        } else {
                            value = parseInt(value);
                        }
                        
                        let startValue = 0;
                        const duration = 2000;
                        const increment = value / (duration / 16);
                        
                        const timer = setInterval(() => {
                            startValue += increment;
                            if (startValue >= value) {
                                target.textContent = finalValue;
                                clearInterval(timer);
                            } else {
                                if (finalValue.includes('%')) {
                                    target.textContent = Math.floor(startValue) + '%';
                                } else if (finalValue.includes('+')) {
                                    target.textContent = Math.floor(startValue) + '+';
                                } else {
                                    target.textContent = Math.floor(startValue);
                                }
                            }
                        }, 16);
                        
                        observer.unobserve(target);
                    }
                });
            }, { threshold: 0.5 });
            
            statNumbers.forEach(stat => {
                observer.observe(stat);
            });
        });
         // Add scroll animations
        document.addEventListener('DOMContentLoaded', function() {
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                }
            });

            // Add hover effect to cards
            const cards = document.querySelectorAll('.method-card, .branch-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });

            // FAQ Accordion
            const faqItems = document.querySelectorAll('.faq-item');
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                question.addEventListener('click', () => {
                    // Close all other items
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Toggle current item
                    item.classList.toggle('active');
                });
            });

            // Contact Form Submission
            const contactForm = document.getElementById('contactForm');
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const subject = document.getElementById('subject').value;
                
                // In a real application, you would send this data to a server
                // For this demo, we'll just show a success message
                alert(`Thank you ${name}! Your message has been received. We'll contact you at ${email} regarding your ${subject} inquiry.`);
                
                // Reset form
                contactForm.reset();
            });
        });
        // Services Navigation
        document.addEventListener('DOMContentLoaded', function() {
            const navBtns = document.querySelectorAll('.nav-btn');
            const sections = document.querySelectorAll('.services-section, .comparison-section, .business-section, .loans-section, .investment-section');
            
            navBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    navBtns.forEach(b => b.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Get target section
                    const targetId = this.getAttribute('data-target');
                    
                    // Hide all sections
                    sections.forEach(section => {
                        section.style.display = 'none';
                    });
                    
                    // Show target section
                    if (targetId === 'personal') {
                        document.getElementById('personal').style.display = 'block';
                        document.querySelector('.comparison-section').style.display = 'block';
                    } else {
                        document.getElementById(targetId).style.display = 'block';
                    }
                    
                    // Scroll to section
                    document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
                });
            });
            
            // Add scroll animations
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                }
            });

            // Add hover effect to cards
            const cards = document.querySelectorAll('.service-card, .loan-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Service buttons
            const serviceBtns = document.querySelectorAll('.btn-service');
            serviceBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    alert('This would navigate to a detailed service page in a real application.');
                });
            });
        });

          // User Management
        let users = JSON.parse(localStorage.getItem('nexusUsers')) || [];
        let currentUser = null;
        let transactions = JSON.parse(localStorage.getItem('nexusTransactions')) || {};

        // DOM Elements
        const loginSection = document.getElementById('loginSection');
        const registerSection = document.getElementById('registerSection');
        const dashboard = document.getElementById('dashboard');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');
        const logoutBtn = document.getElementById('logoutBtn');
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');
        const userAvatar = document.getElementById('userAvatar');
        const balanceAmount = document.getElementById('balanceAmount');
        const accountNumber = document.getElementById('accountNumber');
        const transactionList = document.getElementById('transactionList');

        // Modal Elements
        const depositModal = document.getElementById('depositModal');
        const withdrawModal = document.getElementById('withdrawModal');
        const transferModal = document.getElementById('transferModal');
        const depositBtn = document.getElementById('depositBtn');
        const withdrawBtn = document.getElementById('withdrawBtn');
        const transferBtn = document.getElementById('transferBtn');
        const payBillBtn = document.getElementById('payBillBtn');
        const closeDeposit = document.getElementById('closeDeposit');
        const closeWithdraw = document.getElementById('closeWithdraw');
        const closeTransfer = document.getElementById('closeTransfer');
        const confirmDeposit = document.getElementById('confirmDeposit');
        const confirmWithdraw = document.getElementById('confirmWithdraw');
        const confirmTransfer = document.getElementById('confirmTransfer');

        // Show Register Form
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginSection.style.display = 'none';
            registerSection.style.display = 'flex';
        });

        // Show Login Form
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerSection.style.display = 'none';
            loginSection.style.display = 'flex';
        });

        // Register Form Submission
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;
            
            // Validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Check if user already exists
            const existingUser = users.find(user => user.email === email);
            if (existingUser) {
                alert('User with this email already exists!');
                return;
            }
            
            // Create new user
            const newUser = {
                id: generateId(),
                name,
                email,
                password,
                balance: 1000, // Starting balance for new users
                accountNumber: generateAccountNumber(),
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('nexusUsers', JSON.stringify(users));
            
            // Initialize transactions for new user
            transactions[newUser.id] = [
                {
                    id: generateId(),
                    type: 'deposit',
                    amount: 1000,
                    description: 'Initial deposit',
                    date: new Date().toISOString(),
                    balance: 1000
                }
            ];
            localStorage.setItem('nexusTransactions', JSON.stringify(transactions));
            
            alert('Registration successful! You can now login.');
            registerForm.reset();
            showLogin.click();
        });

        // Login Form Submission
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Find user
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                showDashboard();
                loginForm.reset();
            } else {
                alert('Invalid email or password!');
            }
        });

        // Logout
        logoutBtn.addEventListener('click', function() {
            currentUser = null;
            dashboard.style.display = 'none';
            loginSection.style.display = 'flex';
        });

        // Show Dashboard
        function showDashboard() {
            loginSection.style.display = 'none';
            registerSection.style.display = 'none';
            dashboard.style.display = 'block';
            
            // Update user info
            userName.textContent = currentUser.name;
            userEmail.textContent = currentUser.email;
            userAvatar.textContent = getInitials(currentUser.name);
            balanceAmount.textContent = formatCurrency(currentUser.balance);
            accountNumber.textContent = currentUser.accountNumber.slice(-4);
            
            // Display transactions
            displayTransactions();
        }

        // Display Transactions
        function displayTransactions() {
            const userTransactions = transactions[currentUser.id] || [];
            transactionList.innerHTML = '';
            
            if (userTransactions.length === 0) {
                transactionList.innerHTML = '<p>No transactions yet.</p>';
                return;
            }
            
            // Show latest transactions first
            userTransactions.slice().reverse().forEach(transaction => {
                const transactionItem = document.createElement('div');
                transactionItem.className = 'transaction-item';
                
                const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
                const amountSign = transaction.amount > 0 ? '+' : '';
                
                transactionItem.innerHTML = `
                    <div class="transaction-details">
                        <h4>${transaction.description}</h4>
                        <p>${formatDate(transaction.date)}</p>
                    </div>
                    <div class="transaction-amount ${amountClass}">
                        ${amountSign}${formatCurrency(Math.abs(transaction.amount))}
                    </div>
                `;
                
                transactionList.appendChild(transactionItem);
            });
        }

        // Deposit Modal
        depositBtn.addEventListener('click', function() {
            depositModal.style.display = 'flex';
        });

        closeDeposit.addEventListener('click', function() {
            depositModal.style.display = 'none';
        });

        confirmDeposit.addEventListener('click', function() {
            const amount = parseFloat(document.getElementById('depositAmount').value);
            const description = document.getElementById('depositDescription').value || 'Deposit';
            
            if (!amount || amount <= 0) {
                alert('Please enter a valid amount');
                return;
            }
            
            // Update user balance
            currentUser.balance += amount;
            updateUserData();
            
            // Add transaction
            addTransaction('deposit', amount, description);
            
            // Update UI
            balanceAmount.textContent = formatCurrency(currentUser.balance);
            displayTransactions();
            
            // Close modal and reset form
            depositModal.style.display = 'none';
            document.getElementById('depositAmount').value = '';
            document.getElementById('depositDescription').value = '';
            
            alert(`Successfully deposited ${formatCurrency(amount)}`);
        });

        // Withdraw Modal
        withdrawBtn.addEventListener('click', function() {
            withdrawModal.style.display = 'flex';
        });

        closeWithdraw.addEventListener('click', function() {
            withdrawModal.style.display = 'none';
        });

        confirmWithdraw.addEventListener('click', function() {
            const amount = parseFloat(document.getElementById('withdrawAmount').value);
            const description = document.getElementById('withdrawDescription').value || 'Withdrawal';
            
            if (!amount || amount <= 0) {
                alert('Please enter a valid amount');
                return;
            }
            
            if (amount > currentUser.balance) {
                alert('Insufficient funds!');
                return;
            }
            
            // Update user balance
            currentUser.balance -= amount;
            updateUserData();
            
            // Add transaction
            addTransaction('withdrawal', -amount, description);
            
            // Update UI
            balanceAmount.textContent = formatCurrency(currentUser.balance);
            displayTransactions();
            
            // Close modal and reset form
            withdrawModal.style.display = 'none';
            document.getElementById('withdrawAmount').value = '';
            document.getElementById('withdrawDescription').value = '';
            
            alert(`Successfully withdrew ${formatCurrency(amount)}`);
        });

        // Transfer Modal
        transferBtn.addEventListener('click', function() {
            transferModal.style.display = 'flex';
        });

        closeTransfer.addEventListener('click', function() {
            transferModal.style.display = 'none';
        });

        confirmTransfer.addEventListener('click', function() {
            const toAccount = document.getElementById('transferTo').value;
            const amount = parseFloat(document.getElementById('transferAmount').value);
            const description = document.getElementById('transferDescription').value || `Transfer to ${toAccount}`;
            
            if (!toAccount) {
                alert('Please enter a recipient account number');
                return;
            }
            
            if (!amount || amount <= 0) {
                alert('Please enter a valid amount');
                return;
            }
            
            if (amount > currentUser.balance) {
                alert('Insufficient funds!');
                return;
            }
            
            // Find recipient
            const recipient = users.find(user => user.accountNumber === toAccount);
            if (!recipient) {
                alert('Recipient account not found!');
                return;
            }
            
            if (recipient.id === currentUser.id) {
                alert('You cannot transfer to your own account!');
                return;
            }
            
            // Update balances
            currentUser.balance -= amount;
            recipient.balance += amount;
            
            // Update both users in storage
            updateUserData();
            const recipientIndex = users.findIndex(u => u.id === recipient.id);
            users[recipientIndex] = recipient;
            localStorage.setItem('nexusUsers', JSON.stringify(users));
            
            // Add transactions for both users
            addTransaction('transfer', -amount, `Transfer to ${toAccount}`);
            
            if (!transactions[recipient.id]) {
                transactions[recipient.id] = [];
            }
            transactions[recipient.id].push({
                id: generateId(),
                type: 'transfer',
                amount: amount,
                description: `Transfer from ${currentUser.accountNumber}`,
                date: new Date().toISOString(),
                balance: recipient.balance
            });
            localStorage.setItem('nexusTransactions', JSON.stringify(transactions));
            
            // Update UI
            balanceAmount.textContent = formatCurrency(currentUser.balance);
            displayTransactions();
            
            // Close modal and reset form
            transferModal.style.display = 'none';
            document.getElementById('transferTo').value = '';
            document.getElementById('transferAmount').value = '';
            document.getElementById('transferDescription').value = '';
            
            alert(`Successfully transferred ${formatCurrency(amount)} to account ${toAccount}`);
        });

        // Pay Bill
        payBillBtn.addEventListener('click', function() {
            alert('Bill payment feature would be implemented here. In a real application, this would allow you to pay utilities, credit cards, and other bills.');
        });

        // Close modals when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === depositModal) {
                depositModal.style.display = 'none';
            }
            if (e.target === withdrawModal) {
                withdrawModal.style.display = 'none';
            }
            if (e.target === transferModal) {
                transferModal.style.display = 'none';
            }
        });

        // Utility Functions
        function generateId() {
            return Math.random().toString(36).substring(2) + Date.now().toString(36);
        }

        function generateAccountNumber() {
            return Math.floor(1000000000 + Math.random() * 9000000000).toString();
        }

        function getInitials(name) {
            return name.split(' ').map(n => n[0]).join('').toUpperCase();
        }

        function formatCurrency(amount) {
            return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        }

        function updateUserData() {
            const userIndex = users.findIndex(u => u.id === currentUser.id);
            users[userIndex] = currentUser;
            localStorage.setItem('nexusUsers', JSON.stringify(users));
        }

        function addTransaction(type, amount, description) {
            if (!transactions[currentUser.id]) {
                transactions[currentUser.id] = [];
            }
            
            transactions[currentUser.id].push({
                id: generateId(),
                type,
                amount,
                description,
                date: new Date().toISOString(),
                balance: currentUser.balance
            });
            
            localStorage.setItem('nexusTransactions', JSON.stringify(transactions));
        }

        // Initialize with demo data if no users exist
        if (users.length === 0) {
            const demoUser = {
                id: generateId(),
                name: 'John Doe',
                email: 'demo@nexusbank.com',
                password: 'password123',
                balance: 5250.75,
                accountNumber: '1234567890',
                createdAt: new Date().toISOString()
            };
            users.push(demoUser);
            localStorage.setItem('nexusUsers', JSON.stringify(users));
            
            transactions[demoUser.id] = [
                {
                    id: generateId(),
                    type: 'deposit',
                    amount: 1000,
                    description: 'Initial deposit',
                    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                    balance: 1000
                },
                {
                    id: generateId(),
                    type: 'deposit',
                    amount: 2500,
                    description: 'Paycheck deposit',
                    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    balance: 3500
                },
                {
                    id: generateId(),
                    type: 'withdrawal',
                    amount: -150,
                    description: 'ATM withdrawal',
                    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                    balance: 3350
                },
                {
                    id: generateId(),
                    type: 'transfer',
                    amount: 2000,
                    description: 'Investment transfer',
                    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    balance: 5350
                },
                {
                    id: generateId(),
                    type: 'withdrawal',
                    amount: -99.25,
                    description: 'Grocery store',
                    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    balance: 5250.75
                }
            ];
            localStorage.setItem('nexusTransactions', JSON.stringify(transactions));
        }
        // Login Form Submission - This is the main function that shows dashboard on sign in
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        showDashboard(); // THIS LINE SHOWS THE DASHBOARD
        loginForm.reset();
    } else {
        alert('Invalid email or password!');
    }
});

// Show Dashboard - This function displays the dashboard
function showDashboard() {
    // Hide login/register sections
    loginSection.style.display = 'none';
    registerSection.style.display = 'none';
    
    // Show dashboard - THIS IS THE KEY LINE
    dashboard.style.display = 'block';
    
    // Update user info
    userName.textContent = currentUser.name;
    userEmail.textContent = currentUser.email;
    userAvatar.textContent = getInitials(currentUser.name);
    balanceAmount.textContent = formatCurrency(currentUser.balance);
    accountNumber.textContent = currentUser.accountNumber.slice(-4);
    
    // Display transactions
    displayTransactions();
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    const errorBox = document.querySelector(".error-box");
    const successBox = document.querySelector(".success-box");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let name = document.getElementById("fullName").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let confirmPassword = document.getElementById("confirmPassword").value.trim();

        // Validation
        if (!name || !email || !password || !confirmPassword) {
            showError("All fields are required.");
            return;
        }

        if (password.length < 6) {
            showError("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            showError("Passwords do not match.");
            return;
        }

        // Save to local storage
        const userData = {
            name: name,
            email: email,
            password: password,
            balance: 0,
            ewallet: 0
        };

        localStorage.setItem("nexusUser", JSON.stringify(userData));

        showSuccess("Account created! Redirecting...");

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1800);
    });

    function showError(msg) {
        errorBox.style.display = "block";
        errorBox.innerText = msg;
        successBox.style.display = "none";
    }

    function showSuccess(msg) {
        successBox.style.display = "block";
        successBox.innerText = msg;
        errorBox.style.display = "none";
    }
});




