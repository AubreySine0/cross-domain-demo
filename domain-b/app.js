// // // Check for different transfer methods on page load
// // // Check for different transfer methods on page load
// // // window.addEventListener('load', () => {
// // //     checkForTokenTransfer();
// // //     checkForCacheTransfer();
// // //     setupPostMessageListener(); // This sets up the postMessage listener
// // // });

// // // // Listen for localStorage changes (works across tabs/domains)
// // // window.addEventListener('storage', (event) => {
// // //     console.log('📦 Storage event received:', event);
    
// // //     if (event.key === 'cross-domain-transfer' && event.newValue) {
// // //         try {
// // //             const message = JSON.parse(event.newValue);
// // //             if (message.type === 'ANONYMOUS_ID_TRANSFER') {
// // //                 console.log('🎯 Domain B main page received via localStorage:', message.anonymousId);
// // //                 updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Tab localStorage');
// // //             }
// // //         } catch (error) {
// // //             console.error('Error parsing cross-tab message:', error);
// // //         }
// // //     }
// // // });

// // // Check for different transfer methods on page load
// // window.addEventListener('load', () => {
// //     checkForTokenTransfer();
// //     checkForCacheTransfer();
// //     setupPostMessageListener();
// //     startCrossDomainPolling(); // NEW: Start polling for cross-domain messages
// // });

// // // NEW: Poll localStorage for cross-domain messages
// // function startCrossDomainPolling() {
// //     console.log('🔍 Starting cross-domain polling...');
    
// //     setInterval(() => {
// //         checkForCrossDomainMessages();
// //     }, 1000); // Check every second
    
// //     // Also check immediately
// //     checkForCrossDomainMessages();
// // }

// // // NEW: Check localStorage for messages from other domains
// // function checkForCrossDomainMessages() {
// //     try {
// //         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
// //         keysList.forEach((key, index) => {
// //             const messageData = localStorage.getItem(key);
// //             if (messageData) {
// //                 const message = JSON.parse(messageData);
                
// //                 // Check if this message is for us and unprocessed
// //                 if (message.toDomain === 'localhost:3002' && 
// //                     message.type === 'ANONYMOUS_ID_TRANSFER' &&
// //                     !message.processed) {
                    
// //                     console.log('🎯 Domain B found cross-domain message:', message.anonymousId);
// //                     updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Domain localStorage');
                    
// //                     // Mark as processed to avoid duplicate processing
// //                     message.processed = true;
// //                     localStorage.setItem(key, JSON.stringify(message));
                    
// //                     // Clean up old messages (optional)
// //                     setTimeout(() => {
// //                         localStorage.removeItem(key);
// //                         const updatedKeys = keysList.filter(k => k !== key);
// //                         localStorage.setItem('cross_domain_keys', JSON.stringify(updatedKeys));
// //                     }, 10000); // Clean up after 10 seconds
// //                 }
// //             }
// //         });
// //     } catch (error) {
// //         console.error('❌ Error checking cross-domain messages:', error);
// //     }
// // }

// // // Listen for localStorage changes (works across tabs/domains)
// // window.addEventListener('storage', (event) => {
// //     console.log('📦 Storage event received:', event);
    
// //     if (event.key === 'cross-domain-transfer' && event.newValue) {
// //         try {
// //             const message = JSON.parse(event.newValue);
// //             if (message.type === 'ANONYMOUS_ID_TRANSFER') {
// //                 console.log('🎯 Domain B main page received via localStorage:', message.anonymousId);
// //                 updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Tab localStorage');
// //             }
// //         } catch (error) {
// //             console.error('Error parsing cross-tab message:', error);
// //         }
// //     }
// // });
// // // Server-to-Server Token Transfer
// // async function checkForTokenTransfer() {
// //     const urlParams = new URLSearchParams(window.location.search);
// //     const token = urlParams.get('token');
    
// //     if (token) {
// //         log('Token found in URL, retrieving identity...');
        
// //         try {
// //             const response = await fetch(`http://localhost:3003/api/get-identity/${token}`);
// //             const data = await response.json();
            
// //             if (data.anonymousId) {
// //                 updateReceivedIdentity(data.anonymousId, data.userId, 'Server-to-Server API');
// //                 log(`✅ Retrieved identity via API token: ${data.anonymousId}`);
// //             }
// //         } catch (error) {
// //             log(`❌ Error retrieving identity: ${error.message}`);
// //         }
// //     }
// // }

// // // Shared Cache Transfer
// // function checkForCacheTransfer() {
// //     const urlParams = new URLSearchParams(window.location.search);
// //     const userId = urlParams.get('userId');
    
// //     if (userId) {
// //         const cacheKey = `identity_${userId}`;
// //         const cachedData = localStorage.getItem(cacheKey);
        
// //         if (cachedData) {
// //             const data = JSON.parse(cachedData);
// //             updateReceivedIdentity(data.anonymousId, data.userId, 'Shared Cache');
// //             log(`✅ Retrieved identity from cache: ${data.anonymousId}`);
// //         }
// //     }
// // }

// // // PostMessage Listener (UPDATED to handle both iframe and main page)
// // function setupPostMessageListener() {
// //     window.addEventListener('message', (event) => {
// //         console.log('🔔 Domain B received postMessage:', event);
        
// //         // In production, always verify origin
// //         if (event.origin === 'http://localhost:3001') {
// //             if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
// //                 updateReceivedIdentity(
// //                     event.data.anonymousId, 
// //                     event.data.userId, 
// //                     'PostMessage to Main Page'
// //                 );
// //                 log(`✅ Received identity via PostMessage: ${event.data.anonymousId}`);
// //                 console.log('🎯 Domain B main page received via PostMessage:', event.data.anonymousId);
// //             }
// //         }
// //     });
// // }

// // // Update UI with received identity
// // function updateReceivedIdentity(anonymousId, userId, method) {
// //     document.getElementById('received-anonymous-id').textContent = anonymousId;
// //     document.getElementById('received-user-id').textContent = userId;
// //     document.getElementById('transfer-method').textContent = method;
    
// //     // Here you would normally call: analytics.identify(anonymousId);
// //     console.log(`Would call Segment: analytics.identify("${anonymousId}")`);
// // }

// // // Logging helper
// // function log(message) {
// //     const logEl = document.getElementById('logs');
// //     logEl.style.display = 'block';
// //     logEl.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${message}</div>`;
// // }

// // Check for different transfer methods on page load
// window.addEventListener('load', () => {
//     checkForTokenTransfer();
//     checkForCacheTransfer();
//     setupPostMessageListener();
//     checkForStoredTransfer(); // NEW: Check for iframe transfers
//     startCrossDomainPolling(); // Start polling for cross-domain messages
// });

// // NEW: Check for stored transfer data from iframe
// function checkForStoredTransfer() {
//     const storedId = localStorage.getItem('transferred_anonymous_id');
//     const storedMethod = localStorage.getItem('transfer_method');
//     const storedTimestamp = localStorage.getItem('transfer_timestamp');
    
//     if (storedId) {
//         updateReceivedIdentity(
//             storedId, 
//             localStorage.getItem('transferred_user_id'), 
//             storedMethod || 'Stored Transfer'
//         );
        
//         // Show when the transfer happened
//         const transferTime = storedTimestamp ? new Date(parseInt(storedTimestamp)).toLocaleString() : 'Unknown';
//         log(`✅ Found stored transfer: ${storedId} (received: ${transferTime})`);
//         console.log('🔄 Current stored anonymousId:', storedId);
//     }
// }

// // NEW: Poll localStorage for cross-domain messages
// function startCrossDomainPolling() {
//     console.log('🔍 Starting cross-domain polling...');
    
//     setInterval(() => {
//         checkForCrossDomainMessages();
//     }, 1000); // Check every second
    
//     // Also check immediately
//     checkForCrossDomainMessages();
// }

// // NEW: Check localStorage for messages from other domains
// function checkForCrossDomainMessages() {
//     try {
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
//         keysList.forEach((key, index) => {
//             const messageData = localStorage.getItem(key);
//             if (messageData) {
//                 const message = JSON.parse(messageData);
                
//                 // Check if this message is for us and unprocessed
//                 if (message.toDomain === 'localhost:3002' && 
//                     message.type === 'ANONYMOUS_ID_TRANSFER' &&
//                     !message.processed) {
                    
//                     console.log('🎯 Domain B found cross-domain message:', message.anonymousId);
//                     updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Domain localStorage');
                    
//                     // Mark as processed to avoid duplicate processing
//                     message.processed = true;
//                     localStorage.setItem(key, JSON.stringify(message));
                    
//                     // Clean up old messages (optional)
//                     setTimeout(() => {
//                         localStorage.removeItem(key);
//                         const updatedKeys = keysList.filter(k => k !== key);
//                         localStorage.setItem('cross_domain_keys', JSON.stringify(updatedKeys));
//                     }, 10000); // Clean up after 10 seconds
//                 }
//             }
//         });
//     } catch (error) {
//         console.error('❌ Error checking cross-domain messages:', error);
//     }
// }

// // Listen for localStorage changes (works across tabs/domains)
// window.addEventListener('storage', (event) => {
//     console.log('📦 Storage event received:', event);
    
//     if (event.key === 'cross-domain-transfer' && event.newValue) {
//         try {
//             const message = JSON.parse(event.newValue);
//             if (message.type === 'ANONYMOUS_ID_TRANSFER') {
//                 console.log('🎯 Domain B main page received via localStorage:', message.anonymousId);
//                 updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Tab localStorage');
//             }
//         } catch (error) {
//             console.error('Error parsing cross-tab message:', error);
//         }
//     }
// });

// // Server-to-Server Token Transfer
// async function checkForTokenTransfer() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const token = urlParams.get('token');
    
//     if (token) {
//         log('Token found in URL, retrieving identity...');
        
//         try {
//             const response = await fetch(`http://localhost:3003/api/get-identity/${token}`);
//             const data = await response.json();
            
//             if (data.anonymousId) {
//                 updateReceivedIdentity(data.anonymousId, data.userId, 'Server-to-Server API');
//                 log(`✅ Retrieved identity via API token: ${data.anonymousId}`);
//             }
//         } catch (error) {
//             log(`❌ Error retrieving identity: ${error.message}`);
//         }
//     }
// }

// // Shared Cache Transfer
// function checkForCacheTransfer() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const userId = urlParams.get('userId');
    
//     if (userId) {
//         const cacheKey = `identity_${userId}`;
//         const cachedData = localStorage.getItem(cacheKey);
        
//         if (cachedData) {
//             const data = JSON.parse(cachedData);
//             updateReceivedIdentity(data.anonymousId, data.userId, 'Shared Cache');
//             log(`✅ Retrieved identity from cache: ${data.anonymousId}`);
//         }
//     }
// }

// // PostMessage Listener (UPDATED to handle both iframe and main page)
// function setupPostMessageListener() {
//     window.addEventListener('message', (event) => {
//         console.log('🔔 Domain B received postMessage:', event);
        
//         // In production, always verify origin
//         if (event.origin === 'http://localhost:3001') {
//             if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
//                 updateReceivedIdentity(
//                     event.data.anonymousId, 
//                     event.data.userId, 
//                     'PostMessage to Main Page'
//                 );
//                 log(`✅ Received identity via PostMessage: ${event.data.anonymousId}`);
//                 console.log('🎯 Domain B main page received via PostMessage:', event.data.anonymousId);
//             }
//         }
//     });
// }

// // Update UI with received identity
// function updateReceivedIdentity(anonymousId, userId, method) {
//     document.getElementById('received-anonymous-id').textContent = anonymousId;
//     document.getElementById('received-user-id').textContent = userId;
//     document.getElementById('transfer-method').textContent = method;
    
//     // Here you would normally call: analytics.identify(anonymousId);
//     console.log(`Would call Segment: analytics.identify("${anonymousId}")`);
// }

// // Logging helper
// function log(message) {
//     const logEl = document.getElementById('logs');
//     logEl.style.display = 'block';
//     logEl.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${message}</div>`;
// }






// // Check for different transfer methods on page load
// window.addEventListener('load', () => {
//     checkForTokenTransfer();
//     checkForCacheTransfer();
//     setupPostMessageListener();
//     checkForStoredTransfer(); // NEW: Check for iframe transfers
//     startCrossDomainPolling(); // Start polling for cross-domain messages
// });

// // NEW: Check for stored transfer data from iframe
// function checkForStoredTransfer() {
//     const storedId = localStorage.getItem('transferred_anonymous_id');
//     const storedMethod = localStorage.getItem('transfer_method');
//     const storedTimestamp = localStorage.getItem('transfer_timestamp');
    
//     if (storedId) {
//         updateReceivedIdentity(
//             storedId, 
//             localStorage.getItem('transferred_user_id'), 
//             storedMethod || 'Stored Transfer'
//         );
        
//         // Show when the transfer happened
//         const transferTime = storedTimestamp ? new Date(parseInt(storedTimestamp)).toLocaleString() : 'Unknown';
//         log(`✅ Found stored transfer: ${storedId} (received: ${transferTime})`);
//         console.log('🔄 Current stored anonymousId:', storedId);
//     }
// }

// // NEW: Poll localStorage for cross-domain messages
// function startCrossDomainPolling() {
//     console.log('🔍 Starting cross-domain polling...');
    
//     setInterval(() => {
//         checkForCrossDomainMessages();
//     }, 1000); // Check every second
    
//     // Also check immediately
//     checkForCrossDomainMessages();
// }

// // NEW: Check localStorage for messages from other domains
// function checkForCrossDomainMessages() {
//     try {
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
//         keysList.forEach((key, index) => {
//             const messageData = localStorage.getItem(key);
//             if (messageData) {
//                 const message = JSON.parse(messageData);
                
//                 // Check if this message is for us and unprocessed
//                 if (message.toDomain === 'localhost:3002' && 
//                     message.type === 'ANONYMOUS_ID_TRANSFER' &&
//                     !message.processed) {
                    
//                     console.log('🎯 Domain B found cross-domain message:', message.anonymousId);
//                     updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Domain localStorage');
                    
//                     // Mark as processed to avoid duplicate processing
//                     message.processed = true;
//                     localStorage.setItem(key, JSON.stringify(message));
                    
//                     // Clean up old messages (optional)
//                     setTimeout(() => {
//                         localStorage.removeItem(key);
//                         const updatedKeys = keysList.filter(k => k !== key);
//                         localStorage.setItem('cross_domain_keys', JSON.stringify(updatedKeys));
//                     }, 10000); // Clean up after 10 seconds
//                 }
//             }
//         });
//     } catch (error) {
//         console.error('❌ Error checking cross-domain messages:', error);
//     }
// }

// // Listen for localStorage changes (works across tabs/domains)
// window.addEventListener('storage', (event) => {
//     console.log('📦 Storage event received:', event);
    
//     if (event.key === 'cross-domain-transfer' && event.newValue) {
//         try {
//             const message = JSON.parse(event.newValue);
//             if (message.type === 'ANONYMOUS_ID_TRANSFER') {
//                 console.log('🎯 Domain B main page received via localStorage:', message.anonymousId);
//                 updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Tab localStorage');
//             }
//         } catch (error) {
//             console.error('Error parsing cross-tab message:', error);
//         }
//     }
// });

// // Server-to-Server Token Transfer
// async function checkForTokenTransfer() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const token = urlParams.get('token');
    
//     if (token) {
//         log('Token found in URL, retrieving identity...');
        
//         try {
//             const response = await fetch(`http://localhost:3003/api/get-identity/${token}`);
//             const data = await response.json();
            
//             if (data.anonymousId) {
//                 updateReceivedIdentity(data.anonymousId, data.userId, 'Server-to-Server API');
//                 log(`✅ Retrieved identity via API token: ${data.anonymousId}`);
//             }
//         } catch (error) {
//             log(`❌ Error retrieving identity: ${error.message}`);
//         }
//     }
// }

// // Shared Cache Transfer
// function checkForCacheTransfer() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const userId = urlParams.get('userId');
    
//     if (userId) {
//         const cacheKey = `identity_${userId}`;
//         const cachedData = localStorage.getItem(cacheKey);
        
//         if (cachedData) {
//             const data = JSON.parse(cachedData);
//             updateReceivedIdentity(data.anonymousId, data.userId, 'Shared Cache');
//             log(`✅ Retrieved identity from cache: ${data.anonymousId}`);
//         }
//     }
// }

// // PostMessage Listener (UPDATED to handle both iframe and main page)
// function setupPostMessageListener() {
//     window.addEventListener('message', (event) => {
//         console.log('🔔 Domain B received postMessage:', event);
        
//         // In production, always verify origin
//         if (event.origin === 'http://localhost:3001') {
//             if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
//                 updateReceivedIdentity(
//                     event.data.anonymousId, 
//                     event.data.userId, 
//                     'PostMessage to Main Page'
//                 );
//                 log(`✅ Received identity via PostMessage: ${event.data.anonymousId}`);
//                 console.log('🎯 Domain B main page received via PostMessage:', event.data.anonymousId);
//             }
//         }
//     });
// }

// // Update UI with received identity
// function updateReceivedIdentity(anonymousId, userId, method) {
//     document.getElementById('received-anonymous-id').textContent = anonymousId;
//     document.getElementById('received-user-id').textContent = userId;
//     document.getElementById('transfer-method').textContent = method;
    
//     // Here you would normally call: analytics.identify(anonymousId);
//     console.log(`Would call Segment: analytics.identify("${anonymousId}")`);
// }

// // Logging helper
// function log(message) {
//     const logEl = document.getElementById('logs');
//     logEl.style.display = 'block';
//     logEl.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${message}</div>`;
// }

// // NEW: Generate Domain B's own anonymousId (simulate Segment)
// let currentAnonymousId = 'domainB_' + Math.random().toString(36).substring(2, 15);
// let currentUserId = 'userB_' + Math.random().toString(36).substring(2, 10);

// // NEW: PostMessage Demo from Domain B to Domain A
// function openPostMessageDemoToA() {
//     console.log('Opening PostMessage demo to Domain A...');
//     const container = document.getElementById('iframe-container-a');
//     if (container) {
//         container.style.display = 'block';
//         console.log('Domain A iframe container displayed');
//     }
// }

// function sendPostMessageToA() {
//     console.log('🚀 Domain B sending to Domain A...');
//     const iframe = document.getElementById('domain-a-iframe');
    
//     if (!iframe) {
//         console.error('❌ Domain A iframe not found!');
//         return;
//     }
    
//     const message = {
//         type: 'ANONYMOUS_ID_TRANSFER',
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now(),
//         fromDomain: 'Domain B'
//     };
    
//     console.log('📦 Message to send to Domain A:', message);
    
//     // Wait for iframe to be fully loaded before sending
//     const sendToIframe = () => {
//         if (iframe.contentWindow) {
//             try {
//                 iframe.contentWindow.postMessage(message, 'http://localhost:3001');
//                 console.log('✅ PostMessage sent to Domain A iframe successfully');
//             } catch (error) {
//                 console.error('❌ Error sending postMessage to Domain A iframe:', error);
//             }
//         } else {
//             console.error('❌ Domain A iframe contentWindow not available');
//         }
//     };
    
//     // If iframe is already loaded, send immediately
//     if (iframe.contentWindow) {
//         sendToIframe();
//     } else {
//         // Wait for iframe to load
//         iframe.onload = sendToIframe;
//         console.log('⏳ Waiting for Domain A iframe to load...');
//     }
    
//     // Also store in localStorage for cross-domain polling
//     try {
//         const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
//         const crossDomainMessage = {
//             ...message,
//             fromDomain: 'localhost:3002',
//             toDomain: 'localhost:3001',
//             key: crossDomainKey
//         };
        
//         localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
//         console.log('✅ Cross-domain message stored for Domain A with key:', crossDomainKey);
        
//         // Store the key in a known location for Domain A to find
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
//         keysList.push(crossDomainKey);
//         localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
//         console.log('✅ Key added to cross_domain_keys list');
//     } catch (error) {
//         console.error('❌ localStorage cross-domain error:', error);
//     }
// }


// Generate Domain B's own anonymousId (simulate Segment)
let currentAnonymousId = 'domainB_' + Math.random().toString(36).substring(2, 15);
let currentUserId = 'userB_' + Math.random().toString(36).substring(2, 10);

// Check for different transfer methods on page load
window.addEventListener('load', () => {
    // Update Domain B's identity display
    document.getElementById('domain-b-anonymous-id').textContent = currentAnonymousId;
    document.getElementById('domain-b-user-id').textContent = currentUserId;
    
    // Check for incoming transfers from Domain A
    checkForTokenTransfer();
    checkForCacheTransfer();
    setupPostMessageListener();
    checkForStoredTransfer(); // Check for iframe transfers from Domain A
    startCrossDomainPolling(); // Start polling for cross-domain messages
});

// Check for stored transfer data from iframe
function checkForStoredTransfer() {
    const storedId = localStorage.getItem('transferred_anonymous_id');
    const storedMethod = localStorage.getItem('transfer_method');
    const storedTimestamp = localStorage.getItem('transfer_timestamp');
    
    if (storedId) {
        updateReceivedIdentity(
            storedId, 
            localStorage.getItem('transferred_user_id'), 
            storedMethod || 'Stored Transfer'
        );
        
        // Show when the transfer happened
        const transferTime = storedTimestamp ? new Date(parseInt(storedTimestamp)).toLocaleString() : 'Unknown';
        log(`✅ Found stored transfer: ${storedId} (received: ${transferTime})`);
        console.log('🔄 Current stored anonymousId:', storedId);
    }
}

// Poll localStorage for cross-domain messages
function startCrossDomainPolling() {
    console.log('🔍 Starting cross-domain polling...');
    
    setInterval(() => {
        checkForCrossDomainMessages();
    }, 1000); // Check every second
    
    // Also check immediately
    checkForCrossDomainMessages();
}

// Check localStorage for messages from other domains
function checkForCrossDomainMessages() {
    try {
        const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
        keysList.forEach((key, index) => {
            const messageData = localStorage.getItem(key);
            if (messageData) {
                const message = JSON.parse(messageData);
                
                // Check if this message is for us and unprocessed
                if (message.toDomain === 'localhost:3002' && 
                    message.type === 'ANONYMOUS_ID_TRANSFER' &&
                    !message.processed) {
                    
                    console.log('🎯 Domain B found cross-domain message:', message.anonymousId);
                    updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Domain localStorage');
                    
                    // Mark as processed to avoid duplicate processing
                    message.processed = true;
                    localStorage.setItem(key, JSON.stringify(message));
                    
                    // Clean up old messages (optional)
                    setTimeout(() => {
                        localStorage.removeItem(key);
                        const updatedKeys = keysList.filter(k => k !== key);
                        localStorage.setItem('cross_domain_keys', JSON.stringify(updatedKeys));
                    }, 10000); // Clean up after 10 seconds
                }
            }
        });
    } catch (error) {
        console.error('❌ Error checking cross-domain messages:', error);
    }
}

// Listen for localStorage changes (works across tabs/domains)
window.addEventListener('storage', (event) => {
    console.log('📦 Storage event received:', event);
    
    if (event.key === 'cross-domain-transfer' && event.newValue) {
        try {
            const message = JSON.parse(event.newValue);
            if (message.type === 'ANONYMOUS_ID_TRANSFER') {
                console.log('🎯 Domain B main page received via localStorage:', message.anonymousId);
                updateReceivedIdentity(message.anonymousId, message.userId, 'Cross-Tab localStorage');
            }
        } catch (error) {
            console.error('Error parsing cross-tab message:', error);
        }
    }
});

// Server-to-Server Token Transfer
async function checkForTokenTransfer() {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
        log('Token found in URL, retrieving identity...');
        
        try {
            const response = await fetch(`http://localhost:3003/api/get-identity/${token}`);
            const data = await response.json();
            
            if (data.anonymousId) {
                updateReceivedIdentity(data.anonymousId, data.userId, 'Server-to-Server API');
                log(`✅ Retrieved identity via API token: ${data.anonymousId}`);
            }
        } catch (error) {
            log(`❌ Error retrieving identity: ${error.message}`);
        }
    }
}

// Shared Cache Transfer
function checkForCacheTransfer() {
    const urlParams = new URLSearchParams(window.location.search);
    const userId = urlParams.get('userId');
    
    if (userId) {
        const cacheKey = `identity_${userId}`;
        const cachedData = localStorage.getItem(cacheKey);
        
        if (cachedData) {
            const data = JSON.parse(cachedData);
            updateReceivedIdentity(data.anonymousId, data.userId, 'Shared Cache');
            log(`✅ Retrieved identity from cache: ${data.anonymousId}`);
        }
    }
}

// PostMessage Listener (UPDATED to handle both iframe and main page)
function setupPostMessageListener() {
    window.addEventListener('message', (event) => {
        console.log('🔔 Domain B received postMessage:', event);
        
        // In production, always verify origin
        if (event.origin === 'http://localhost:3001') {
            if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
                updateReceivedIdentity(
                    event.data.anonymousId, 
                    event.data.userId, 
                    'PostMessage to Main Page'
                );
                log(`✅ Received identity via PostMessage: ${event.data.anonymousId}`);
                console.log('🎯 Domain B main page received via PostMessage:', event.data.anonymousId);
            }
        }
    });
}

// Update UI with received identity from Domain A
function updateReceivedIdentity(anonymousId, userId, method) {
    document.getElementById('received-anonymous-id').textContent = anonymousId;
    document.getElementById('received-user-id').textContent = userId;
    document.getElementById('transfer-method').textContent = method;
    
    // Here you would normally call: analytics.identify(anonymousId);
    console.log(`Would call Segment: analytics.identify("${anonymousId}")`);
}

// Logging helper
function log(message) {
    const logEl = document.getElementById('logs');
    logEl.style.display = 'block';
    logEl.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${message}</div>`;
}

// ===== DOMAIN B TO DOMAIN A TRANSFER FUNCTIONS =====

// PostMessage Demo from Domain B to Domain A
function openPostMessageDemoToA() {
    console.log('Opening PostMessage demo to Domain A...');
    const container = document.getElementById('iframe-container-a');
    if (container) {
        container.style.display = 'block';
        console.log('Domain A iframe container displayed');
    }
}

function sendPostMessageToA() {
    console.log('🚀 Domain B sending to Domain A...');
    const iframe = document.getElementById('domain-a-iframe');
    
    if (!iframe) {
        console.error('❌ Domain A iframe not found!');
        return;
    }
    
    const message = {
        type: 'ANONYMOUS_ID_TRANSFER',
        anonymousId: currentAnonymousId,
        userId: currentUserId,
        timestamp: Date.now(),
        fromDomain: 'Domain B'
    };
    
    console.log('📦 Message to send to Domain A:', message);
    
    // Wait for iframe to be fully loaded before sending
    const sendToIframe = () => {
        if (iframe.contentWindow) {
            try {
                iframe.contentWindow.postMessage(message, 'http://localhost:3001');
                console.log('✅ PostMessage sent to Domain A iframe successfully');
                log(`✅ Sent Domain B identity to Domain A: ${currentAnonymousId}`);
            } catch (error) {
                console.error('❌ Error sending postMessage to Domain A iframe:', error);
            }
        } else {
            console.error('❌ Domain A iframe contentWindow not available');
        }
    };
    
    // If iframe is already loaded, send immediately
    if (iframe.contentWindow) {
        sendToIframe();
    } else {
        // Wait for iframe to load
        iframe.onload = sendToIframe;
        console.log('⏳ Waiting for Domain A iframe to load...');
    }
    
    // Also store in localStorage for cross-domain polling
    try {
        const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        const crossDomainMessage = {
            ...message,
            fromDomain: 'localhost:3002',
            toDomain: 'localhost:3001',
            key: crossDomainKey
        };
        
        localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
        console.log('✅ Cross-domain message stored for Domain A with key:', crossDomainKey);
        
        // Store the key in a known location for Domain A to find
        const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        keysList.push(crossDomainKey);
        localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
        console.log('✅ Key added to cross_domain_keys list');
    } catch (error) {
        console.error('❌ localStorage cross-domain error:', error);
    }
}