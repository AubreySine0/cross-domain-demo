// // Simulate Segment anonymousId
// let currentAnonymousId = 'anon_' + Math.random().toString(36).substring(2, 15);
// let currentUserId = 'user_' + Math.random().toString(36).substring(2, 10);

// // Update UI with current identity
// document.getElementById('anonymous-id').textContent = currentAnonymousId;
// document.getElementById('user-id').textContent = currentUserId;

// // Server-to-Server API Transfer
// async function transferViaAPI() {
//     const logEl = document.getElementById('api-log');
//     logEl.style.display = 'block';
//     logEl.innerHTML = 'Storing identity in shared API...';

//     try {
//         const response = await fetch('http://localhost:3003/api/store-identity', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 anonymousId: currentAnonymousId,
//                 userId: currentUserId
//             })
//         });

//         const data = await response.json();
//         if (data.success) {
//             const transferUrl = `http://localhost:3002?token=${data.token}`;
//             logEl.innerHTML += `<br>✅ Identity stored! Token: ${data.token}`;
//             logEl.innerHTML += `<br>🔗 <a href="${transferUrl}" target="_blank">Click to visit Domain B with token</a>`;
//         }
//     } catch (error) {
//         logEl.innerHTML += `<br>❌ Error: ${error.message}`;
//     }
// }

// // PostMessage Demo
// function openPostMessageDemo() {
//     console.log('Opening PostMessage demo...');
//     const container = document.getElementById('iframe-container');
//     container.style.display = 'block';
//     console.log('Container display set to block');
    
//     // Wait a moment then check if iframe loaded
//     setTimeout(() => {
//         const iframe = document.getElementById('domain-b-iframe');
//         console.log('Iframe element:', iframe);
//         console.log('Iframe src:', iframe.src);
//         console.log('Iframe contentWindow:', iframe.contentWindow);
//     }, 2000);
// }

// // function sendPostMessage() {
// //     console.log('🚀 Starting sendPostMessage...');
// //     const iframe = document.getElementById('domain-b-iframe');
    
// //     const message = {
// //         type: 'ANONYMOUS_ID_TRANSFER',
// //         anonymousId: currentAnonymousId,
// //         userId: currentUserId,
// //         timestamp: Date.now()
// //     };
    
// //     console.log('📦 Message to send:', message);
    
// //     // Send to iframe (existing functionality)
// //     if (iframe && iframe.contentWindow) {
// //         try {
// //             iframe.contentWindow.postMessage(message, 'http://localhost:3002');
// //             console.log('✅ PostMessage sent to iframe successfully');
// //         } catch (error) {
// //             console.error('❌ Error sending postMessage to iframe:', error);
// //         }
// //     }
    
// //     // Option: Open Domain B in popup and send message
// //     try {
// //         const popup = window.open('http://localhost:3002', 'domainBPopup', 'width=600,height=400');
        
// //         // Wait a moment for popup to load, then send message
// //         setTimeout(() => {
// //             if (popup && !popup.closed) {
// //                 popup.postMessage(message, 'http://localhost:3002');
// //                 console.log('✅ PostMessage sent to Domain B popup');
// //             }
// //         }, 2000);
// //     } catch (error) {
// //         console.error('❌ Popup postMessage error:', error);
// //     }
// // }

// function sendPostMessage() {
//     console.log('🚀 Starting sendPostMessage...');
//     const iframe = document.getElementById('domain-b-iframe');
    
//     const message = {
//         type: 'ANONYMOUS_ID_TRANSFER',
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     console.log('📦 Message to send:', message);
    
//     // Method 1: Send to iframe (existing functionality)
//     if (iframe && iframe.contentWindow) {
//         try {
//             iframe.contentWindow.postMessage(message, 'http://localhost:3002');
//             console.log('✅ PostMessage sent to iframe successfully');
//         } catch (error) {
//             console.error('❌ Error sending postMessage to iframe:', error);
//         }
//     }
    
//     // Method 2: Store in localStorage with unique key for Domain B to poll
//     try {
//         const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
//         const crossDomainMessage = {
//             ...message,
//             fromDomain: 'localhost:3001',
//             toDomain: 'localhost:3002',
//             key: crossDomainKey
//         };
        
//         localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
//         console.log('✅ Cross-domain message stored in localStorage with key:', crossDomainKey);
        
//         // Store the key in a known location for Domain B to find
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
//         keysList.push(crossDomainKey);
//         localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
//         console.log('✅ Key added to cross_domain_keys list');
//     } catch (error) {
//         console.error('❌ localStorage cross-domain error:', error);
//     }
    
//     // Method 3: Optional popup (for demonstration)
//     const showPopup = confirm('Also demonstrate popup method? (Click OK for popup, Cancel to skip)');
//     if (showPopup) {
//         try {
//             const popup = window.open('http://localhost:3002', 'domainBPopup', 'width=600,height=400');
            
//             setTimeout(() => {
//                 if (popup && !popup.closed) {
//                     popup.postMessage(message, 'http://localhost:3002');
//                     console.log('✅ PostMessage sent to Domain B popup');
//                 }
//             }, 2000);
//         } catch (error) {
//             console.error('❌ Popup postMessage error:', error);
//         }
//     }
// }
// // Shared Cache Demo (simulated with localStorage for demo)
// function storeInSharedCache() {
//     const logEl = document.getElementById('cache-log');
//     logEl.style.display = 'block';
    
//     // In real implementation, this would go to Redis/shared DB
//     const cacheKey = `identity_${currentUserId}`;
//     const cacheData = {
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    
//     logEl.innerHTML = `✅ Stored in cache with key: ${cacheKey}`;
//     logEl.innerHTML += `<br>🔗 <a href="http://localhost:3002?userId=${currentUserId}" target="_blank">Visit Domain B to retrieve</a>`;
// }

// // Simulate Segment anonymousId
// let currentAnonymousId = 'anon_' + Math.random().toString(36).substring(2, 15);
// let currentUserId = 'user_' + Math.random().toString(36).substring(2, 10);

// // Update UI with current identity
// document.getElementById('anonymous-id').textContent = currentAnonymousId;
// document.getElementById('user-id').textContent = currentUserId;

// // Server-to-Server API Transfer
// async function transferViaAPI() {
//     const logEl = document.getElementById('api-log');
//     logEl.style.display = 'block';
//     logEl.innerHTML = 'Storing identity in shared API...';

//     try {
//         const response = await fetch('http://localhost:3003/api/store-identity', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 anonymousId: currentAnonymousId,
//                 userId: currentUserId
//             })
//         });

//         const data = await response.json();
//         if (data.success) {
//             const transferUrl = `http://localhost:3002?token=${data.token}`;
//             logEl.innerHTML += `<br>✅ Identity stored! Token: ${data.token}`;
//             logEl.innerHTML += `<br>🔗 <a href="${transferUrl}" target="_blank">Click to visit Domain B with token</a>`;
//         }
//     } catch (error) {
//         logEl.innerHTML += `<br>❌ Error: ${error.message}`;
//     }
// }

// // PostMessage Demo
// function openPostMessageDemo() {
//     console.log('Opening PostMessage demo...');
//     const container = document.getElementById('iframe-container');
//     container.style.display = 'block';
//     console.log('Container display set to block');
    
//     // Wait a moment then check if iframe loaded
//     setTimeout(() => {
//         const iframe = document.getElementById('domain-b-iframe');
//         console.log('Iframe element:', iframe);
//         console.log('Iframe src:', iframe.src);
//         console.log('Iframe contentWindow:', iframe.contentWindow);
//     }, 2000);
// }

// function sendPostMessage() {
//     console.log('🚀 Starting sendPostMessage...');
//     const iframe = document.getElementById('domain-b-iframe');
    
//     if (!iframe) {
//         console.error('❌ Iframe not found!');
//         return;
//     }
    
//     const message = {
//         type: 'ANONYMOUS_ID_TRANSFER',
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     console.log('📦 Message to send:', message);
    
//     // Wait for iframe to be fully loaded before sending
//     const sendToIframe = () => {
//         if (iframe.contentWindow) {
//             try {
//                 iframe.contentWindow.postMessage(message, 'http://localhost:3002');
//                 console.log('✅ PostMessage sent to iframe successfully');
//             } catch (error) {
//                 console.error('❌ Error sending postMessage to iframe:', error);
//             }
//         } else {
//             console.error('❌ Iframe contentWindow not available');
//         }
//     };
    
//     // If iframe is already loaded, send immediately
//     if (iframe.contentWindow) {
//         sendToIframe();
//     } else {
//         // Wait for iframe to load
//         iframe.onload = sendToIframe;
//         console.log('⏳ Waiting for iframe to load...');
//     }
    
//     // Method 2: Store in localStorage with unique key for Domain B to poll
//     try {
//         const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
//         const crossDomainMessage = {
//             ...message,
//             fromDomain: 'localhost:3001',
//             toDomain: 'localhost:3002',
//             key: crossDomainKey
//         };
        
//         localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
//         console.log('✅ Cross-domain message stored in localStorage with key:', crossDomainKey);
        
//         // Store the key in a known location for Domain B to find
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
//         keysList.push(crossDomainKey);
//         localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
//         console.log('✅ Key added to cross_domain_keys list');
//     } catch (error) {
//         console.error('❌ localStorage cross-domain error:', error);
//     }
    
//     // Method 3: Optional popup (for demonstration)
//     const showPopup = confirm('Also demonstrate popup method? (Click OK for popup, Cancel to skip)');
//     if (showPopup) {
//         try {
//             const popup = window.open('http://localhost:3002', 'domainBPopup', 'width=600,height=400');
            
//             setTimeout(() => {
//                 if (popup && !popup.closed) {
//                     popup.postMessage(message, 'http://localhost:3002');
//                     console.log('✅ PostMessage sent to Domain B popup');
//                 }
//             }, 2000);
//         } catch (error) {
//             console.error('❌ Popup postMessage error:', error);
//         }
//     }
// }

// // Shared Cache Demo (simulated with localStorage for demo)
// function storeInSharedCache() {
//     const logEl = document.getElementById('cache-log');
//     logEl.style.display = 'block';
    
//     // In real implementation, this would go to Redis/shared DB
//     const cacheKey = `identity_${currentUserId}`;
//     const cacheData = {
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    
//     logEl.innerHTML = `✅ Stored in cache with key: ${cacheKey}`;
//     logEl.innerHTML += `<br>🔗 <a href="http://localhost:3002?userId=${currentUserId}" target="_blank">Visit Domain B to retrieve</a>`;
// }




// // Simulate Segment anonymousId
// let currentAnonymousId = 'anon_' + Math.random().toString(36).substring(2, 15);
// let currentUserId = 'user_' + Math.random().toString(36).substring(2, 10);

// // Update UI with current identity
// document.getElementById('anonymous-id').textContent = currentAnonymousId;
// document.getElementById('user-id').textContent = currentUserId;

// // Server-to-Server API Transfer
// async function transferViaAPI() {
//     const logEl = document.getElementById('api-log');
//     logEl.style.display = 'block';
//     logEl.innerHTML = 'Storing identity in shared API...';

//     try {
//         const response = await fetch('http://localhost:3003/api/store-identity', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 anonymousId: currentAnonymousId,
//                 userId: currentUserId
//             })
//         });

//         const data = await response.json();
//         if (data.success) {
//             const transferUrl = `http://localhost:3002?token=${data.token}`;
//             logEl.innerHTML += `<br>✅ Identity stored! Token: ${data.token}`;
//             logEl.innerHTML += `<br>🔗 <a href="${transferUrl}" target="_blank">Click to visit Domain B with token</a>`;
//         }
//     } catch (error) {
//         logEl.innerHTML += `<br>❌ Error: ${error.message}`;
//     }
// }

// // PostMessage Demo
// function openPostMessageDemo() {
//     console.log('Opening PostMessage demo...');
//     const container = document.getElementById('iframe-container');
//     container.style.display = 'block';
//     console.log('Container display set to block');
    
//     // Wait a moment then check if iframe loaded
//     setTimeout(() => {
//         const iframe = document.getElementById('domain-b-iframe');
//         console.log('Iframe element:', iframe);
//         console.log('Iframe src:', iframe.src);
//         console.log('Iframe contentWindow:', iframe.contentWindow);
//     }, 2000);
// }

// function sendPostMessage() {
//     console.log('🚀 Starting sendPostMessage...');
//     const iframe = document.getElementById('domain-b-iframe');
    
//     if (!iframe) {
//         console.error('❌ Iframe not found!');
//         return;
//     }
    
//     const message = {
//         type: 'ANONYMOUS_ID_TRANSFER',
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     console.log('📦 Message to send:', message);
    
//     // Wait for iframe to be fully loaded before sending
//     const sendToIframe = () => {
//         if (iframe.contentWindow) {
//             try {
//                 iframe.contentWindow.postMessage(message, 'http://localhost:3002');
//                 console.log('✅ PostMessage sent to iframe successfully');
//             } catch (error) {
//                 console.error('❌ Error sending postMessage to iframe:', error);
//             }
//         } else {
//             console.error('❌ Iframe contentWindow not available');
//         }
//     };
    
//     // If iframe is already loaded, send immediately
//     if (iframe.contentWindow) {
//         sendToIframe();
//     } else {
//         // Wait for iframe to load
//         iframe.onload = sendToIframe;
//         console.log('⏳ Waiting for iframe to load...');
//     }
    
//     // Method 2: Store in localStorage with unique key for Domain B to poll
//     try {
//         const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
//         const crossDomainMessage = {
//             ...message,
//             fromDomain: 'localhost:3001',
//             toDomain: 'localhost:3002',
//             key: crossDomainKey
//         };
        
//         localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
//         console.log('✅ Cross-domain message stored in localStorage with key:', crossDomainKey);
        
//         // Store the key in a known location for Domain B to find
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
//         keysList.push(crossDomainKey);
//         localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
//         console.log('✅ Key added to cross_domain_keys list');
//     } catch (error) {
//         console.error('❌ localStorage cross-domain error:', error);
//     }
    
//     // Method 3: Optional popup (for demonstration)
//     const showPopup = confirm('Also demonstrate popup method? (Click OK for popup, Cancel to skip)');
//     if (showPopup) {
//         try {
//             const popup = window.open('http://localhost:3002', 'domainBPopup', 'width=600,height=400');
            
//             setTimeout(() => {
//                 if (popup && !popup.closed) {
//                     popup.postMessage(message, 'http://localhost:3002');
//                     console.log('✅ PostMessage sent to Domain B popup');
//                 }
//             }, 2000);
//         } catch (error) {
//             console.error('❌ Popup postMessage error:', error);
//         }
//     }
// }

// // Shared Cache Demo (simulated with localStorage for demo)
// function storeInSharedCache() {
//     const logEl = document.getElementById('cache-log');
//     logEl.style.display = 'block';
    
//     // In real implementation, this would go to Redis/shared DB
//     const cacheKey = `identity_${currentUserId}`;
//     const cacheData = {
//         anonymousId: currentAnonymousId,
//         userId: currentUserId,
//         timestamp: Date.now()
//     };
    
//     localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    
//     logEl.innerHTML = `✅ Stored in cache with key: ${cacheKey}`;
//     logEl.innerHTML += `<br>🔗 <a href="http://localhost:3002?userId=${currentUserId}" target="_blank">Visit Domain B to retrieve</a>`;
// }

// // NEW: Set up Domain A to receive messages from Domain B
// window.addEventListener('load', () => {
//     setupPostMessageListenerFromB();
//     startCrossDomainPolling();
// });

// // NEW: Listen for messages from Domain B
// function setupPostMessageListenerFromB() {
//     window.addEventListener('message', (event) => {
//         console.log('🔔 Domain A received postMessage:', event);
        
//         // Check if message is from Domain B
//         if (event.origin === 'http://localhost:3002') {
//             if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
//                 console.log('🎯 Domain A received anonymousId from Domain B:', event.data.anonymousId);
//                 updateReceivedIdentityFromB(
//                     event.data.anonymousId, 
//                     event.data.userId, 
//                     'PostMessage from Domain B'
//                 );
//             }
//         }
//     });
// }

// // NEW: Poll for cross-domain messages from Domain B
// function startCrossDomainPolling() {
//     console.log('🔍 Domain A starting cross-domain polling...');
    
//     setInterval(() => {
//         checkForCrossDomainMessagesFromB();
//     }, 1000); // Check every second
    
//     checkForCrossDomainMessagesFromB();
// }

// // NEW: Check localStorage for messages from Domain B
// function checkForCrossDomainMessagesFromB() {
//     try {
//         const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
//         keysList.forEach((key) => {
//             const messageData = localStorage.getItem(key);
//             if (messageData) {
//                 const message = JSON.parse(messageData);
                
//                 // Check if this message is for Domain A and unprocessed
//                 if (message.toDomain === 'localhost:3001' && 
//                     message.type === 'ANONYMOUS_ID_TRANSFER' &&
//                     !message.processed) {
                    
//                     console.log('🎯 Domain A found cross-domain message from Domain B:', message.anonymousId);
//                     updateReceivedIdentityFromB(message.anonymousId, message.userId, 'Cross-Domain localStorage from Domain B');
                    
//                     // Mark as processed
//                     message.processed = true;
//                     localStorage.setItem(key, JSON.stringify(message));
//                 }
//             }
//         });
//     } catch (error) {
//         console.error('❌ Error checking cross-domain messages:', error);
//     }
// }

// // NEW: Update UI when receiving identity from Domain B
// function updateReceivedIdentityFromB(anonymousId, userId, method) {
//     console.log(`📥 Domain A received: ${anonymousId} via ${method}`);
    
//     // Add to page if there's a designated area
//     const receivedEl = document.getElementById('received-from-b');
//     if (receivedEl) {
//         receivedEl.innerHTML = `
//             <h4>📥 Received from Domain B:</h4>
//             <p><strong>AnonymousId:</strong> ${anonymousId}</p>
//             <p><strong>UserId:</strong> ${userId}</p>
//             <p><strong>Method:</strong> ${method}</p>
//         `;
//         receivedEl.style.display = 'block';
//     } else {
//         // Log if no designated element
//         console.log(`✅ Would update UI with: ${anonymousId} from ${method}`);
//     }
// }

// Simulate Segment anonymousId
let currentAnonymousId = 'anon_' + Math.random().toString(36).substring(2, 15);
let currentUserId = 'user_' + Math.random().toString(36).substring(2, 10);

// Update UI with current identity
document.getElementById('anonymous-id').textContent = currentAnonymousId;
document.getElementById('user-id').textContent = currentUserId;

// Server-to-Server API Transfer
async function transferViaAPI() {
    const logEl = document.getElementById('api-log');
    logEl.style.display = 'block';
    logEl.innerHTML = 'Storing identity in shared API...';

    try {
        const response = await fetch('http://localhost:3003/api/store-identity', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                anonymousId: currentAnonymousId,
                userId: currentUserId
            })
        });

        const data = await response.json();
        if (data.success) {
            const transferUrl = `http://localhost:3002?token=${data.token}`;
            logEl.innerHTML += `<br>✅ Identity stored! Token: ${data.token}`;
            logEl.innerHTML += `<br>🔗 <a href="${transferUrl}" target="_blank">Click to visit Domain B with token</a>`;
        }
    } catch (error) {
        logEl.innerHTML += `<br>❌ Error: ${error.message}`;
    }
}

// PostMessage Demo
function openPostMessageDemo() {
    console.log('Opening PostMessage demo...');
    const container = document.getElementById('iframe-container');
    container.style.display = 'block';
    console.log('Container display set to block');
    
    // Wait a moment then check if iframe loaded
    setTimeout(() => {
        const iframe = document.getElementById('domain-b-iframe');
        console.log('Iframe element:', iframe);
        console.log('Iframe src:', iframe.src);
        console.log('Iframe contentWindow:', iframe.contentWindow);
    }, 2000);
}

function sendPostMessage() {
    console.log('🚀 Starting sendPostMessage...');
    const iframe = document.getElementById('domain-b-iframe');
    
    if (!iframe) {
        console.error('❌ Iframe not found!');
        return;
    }
    
    const message = {
        type: 'ANONYMOUS_ID_TRANSFER',
        anonymousId: currentAnonymousId,
        userId: currentUserId,
        timestamp: Date.now()
    };
    
    console.log('📦 Message to send:', message);
    
    // Wait for iframe to be fully loaded before sending
    const sendToIframe = () => {
        if (iframe.contentWindow) {
            try {
                iframe.contentWindow.postMessage(message, 'http://localhost:3002');
                console.log('✅ PostMessage sent to iframe successfully');
            } catch (error) {
                console.error('❌ Error sending postMessage to iframe:', error);
            }
        } else {
            console.error('❌ Iframe contentWindow not available');
        }
    };
    
    // If iframe is already loaded, send immediately
    if (iframe.contentWindow) {
        sendToIframe();
    } else {
        // Wait for iframe to load
        iframe.onload = sendToIframe;
        console.log('⏳ Waiting for iframe to load...');
    }
    
    // Method 2: Store in localStorage with unique key for Domain B to poll
    try {
        const crossDomainKey = `cross_domain_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        const crossDomainMessage = {
            ...message,
            fromDomain: 'localhost:3001',
            toDomain: 'localhost:3002',
            key: crossDomainKey
        };
        
        localStorage.setItem(crossDomainKey, JSON.stringify(crossDomainMessage));
        console.log('✅ Cross-domain message stored in localStorage with key:', crossDomainKey);
        
        // Store the key in a known location for Domain B to find
        const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        keysList.push(crossDomainKey);
        localStorage.setItem('cross_domain_keys', JSON.stringify(keysList));
        
        console.log('✅ Key added to cross_domain_keys list');
    } catch (error) {
        console.error('❌ localStorage cross-domain error:', error);
    }
    
    // Method 3: Optional popup (for demonstration)
    const showPopup = confirm('Also demonstrate popup method? (Click OK for popup, Cancel to skip)');
    if (showPopup) {
        try {
            const popup = window.open('http://localhost:3002', 'domainBPopup', 'width=600,height=400');
            
            setTimeout(() => {
                if (popup && !popup.closed) {
                    popup.postMessage(message, 'http://localhost:3002');
                    console.log('✅ PostMessage sent to Domain B popup');
                }
            }, 2000);
        } catch (error) {
            console.error('❌ Popup postMessage error:', error);
        }
    }
}

// Shared Cache Demo (simulated with localStorage for demo)
function storeInSharedCache() {
    const logEl = document.getElementById('cache-log');
    logEl.style.display = 'block';
    
    // In real implementation, this would go to Redis/shared DB
    const cacheKey = `identity_${currentUserId}`;
    const cacheData = {
        anonymousId: currentAnonymousId,
        userId: currentUserId,
        timestamp: Date.now()
    };
    
    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    
    logEl.innerHTML = `✅ Stored in cache with key: ${cacheKey}`;
    logEl.innerHTML += `<br>🔗 <a href="http://localhost:3002?userId=${currentUserId}" target="_blank">Visit Domain B to retrieve</a>`;
}

// NEW: Set up Domain A to receive messages from Domain B
window.addEventListener('load', () => {
    setupPostMessageListenerFromB();
    startCrossDomainPolling();
    checkForStoredTransferFromB(); // Check for stored transfers from Domain B
});

// NEW: Check for stored transfer data from Domain B iframe
function checkForStoredTransferFromB() {
    const storedId = localStorage.getItem('received_from_domainb_anonymous_id');
    const storedMethod = localStorage.getItem('received_from_domainb_method');
    const storedTimestamp = localStorage.getItem('received_from_domainb_timestamp');
    
    if (storedId) {
        updateReceivedIdentityFromB(
            storedId, 
            localStorage.getItem('received_from_domainb_user_id'), 
            storedMethod || 'Stored Transfer from Domain B'
        );
        
        // Show when the transfer happened
        const transferTime = storedTimestamp ? new Date(parseInt(storedTimestamp)).toLocaleString() : 'Unknown';
        console.log(`✅ Found stored transfer from Domain B: ${storedId} (received: ${transferTime})`);
    }
}

// NEW: Listen for messages from Domain B
function setupPostMessageListenerFromB() {
    window.addEventListener('message', (event) => {
        console.log('🔔 Domain A received postMessage:', event);
        
        // Check if message is from Domain B
        if (event.origin === 'http://localhost:3002') {
            if (event.data && event.data.type === 'ANONYMOUS_ID_TRANSFER') {
                console.log('🎯 Domain A received anonymousId from Domain B:', event.data.anonymousId);
                updateReceivedIdentityFromB(
                    event.data.anonymousId, 
                    event.data.userId, 
                    'PostMessage from Domain B'
                );
            }
        }
    });
}

// NEW: Poll for cross-domain messages from Domain B
function startCrossDomainPolling() {
    console.log('🔍 Domain A starting cross-domain polling...');
    
    setInterval(() => {
        checkForCrossDomainMessagesFromB();
    }, 1000); // Check every second
    
    checkForCrossDomainMessagesFromB();
}

// NEW: Check localStorage for messages from Domain B
function checkForCrossDomainMessagesFromB() {
    try {
        const keysList = JSON.parse(localStorage.getItem('cross_domain_keys') || '[]');
        
        keysList.forEach((key) => {
            const messageData = localStorage.getItem(key);
            if (messageData) {
                const message = JSON.parse(messageData);
                
                // Check if this message is for Domain A and unprocessed
                if (message.toDomain === 'localhost:3001' && 
                    message.type === 'ANONYMOUS_ID_TRANSFER' &&
                    !message.processed) {
                    
                    console.log('🎯 Domain A found cross-domain message from Domain B:', message.anonymousId);
                    updateReceivedIdentityFromB(message.anonymousId, message.userId, 'Cross-Domain localStorage from Domain B');
                    
                    // Mark as processed
                    message.processed = true;
                    localStorage.setItem(key, JSON.stringify(message));
                }
            }
        });
    } catch (error) {
        console.error('❌ Error checking cross-domain messages:', error);
    }
}

// NEW: Update UI when receiving identity from Domain B
function updateReceivedIdentityFromB(anonymousId, userId, method) {
    console.log(`📥 Domain A received: ${anonymousId} via ${method}`);
    
    // Add to page if there's a designated area
    const receivedEl = document.getElementById('received-from-b');
    if (receivedEl) {
        receivedEl.innerHTML = `
            <h4>📥 Received from Domain B:</h4>
            <p><strong>AnonymousId:</strong> ${anonymousId}</p>
            <p><strong>UserId:</strong> ${userId}</p>
            <p><strong>Method:</strong> ${method}</p>
            <p><em>🎯 In real app: analytics.identify("${anonymousId}")</em></p>
        `;
        receivedEl.style.display = 'block';
        receivedEl.className = 'demo-box';
    } else {
        // Log if no designated element
        console.log(`✅ Would update UI with: ${anonymousId} from ${method}`);
    }
}