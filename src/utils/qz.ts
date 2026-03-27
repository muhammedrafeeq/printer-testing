"use client";

declare global {
    interface Window {
        qz: any;
    }
}

function waitForQZ(): Promise<any> {
    return new Promise((resolve, reject) => {
        let attempts = 0;

        const check = () => {
            if (typeof window !== "undefined" && window.qz) {
                resolve(window.qz);
            } else if (attempts > 20) {
                reject(new Error("QZ Tray script failed to load"));
            } else {
                attempts++;
                if (typeof window !== "undefined") {
                    setTimeout(check, 300);
                }
            }
        };

        check();
    });
}

export async function connectQZ() {
    const qz = await waitForQZ();

    if (!qz.websocket.isActive()) {
        await qz.websocket.connect();
    }

    return qz;
}

export async function getPrinters() {
    const qz = await connectQZ();
    return await qz.printers.find();
}


// "use client";

// declare global {
//     interface Window {
//         qz: any;
//     }
// }

// function waitForQZ(): Promise<any> {
//     return new Promise((resolve, reject) => {
//         let attempts = 0;

//         const check = () => {
//             if (typeof window !== "undefined" && window.qz) {
//                 resolve(window.qz);
//             } else if (attempts > 20) {
//                 reject(new Error("QZ Tray script failed to load"));
//             } else {
//                 attempts++;
//                 setTimeout(check, 300);
//             }
//         };

//         check();
//     });
// }

// export async function connectQZ() {
//     const qz = await waitForQZ();

//     if (!qz.websocket.isActive()) {
//         // 🔐 FORCE secure connection (THIS IS THE KEY)
//         qz.websocket.setHostname("localhost");
//         qz.websocket.setPort(8181);
//         qz.websocket.setProtocol("wss");

//         await qz.websocket.connect();
//     }

//     return qz;
// }

// export async function getPrinters() {
//     const qz = await connectQZ();
//     return await qz.printers.find();
// }
