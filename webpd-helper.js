 const audioContext = new AudioContext()

    const loadingDiv = document.querySelector('#loading')
const startButton = document.querySelector('#start')


            let patch = null
            let stream = null
            let webpdNode = null

            const initApp = async () => {
                // Register the worklet
                await WebPdRuntime.initialize(audioContext)

                // Fetch the patch code
                response = await fetch('patch.wasm')
                patch = await response.arrayBuffer()

                // Comment this if you don't need audio input
                // stream = await navigator.mediaDevices.getUserMedia({ audio: true })

                // Hide loading and show start button
                loadingDiv.style.display = 'none'
                startButton.style.display = 'block'
            }

            const startApp = async () => {
                // AudioContext needs to be resumed on click to protects users 
                // from being spammed with autoplay.
                // See : https://github.com/WebAudio/web-audio-api/issues/345
                if (audioContext.state === 'suspended') {
                    audioContext.resume()
                }

                // Setup web audio graph
                webpdNode = await WebPdRuntime.run(
                    audioContext, 
                    patch, 
                    WebPdRuntime.defaultSettingsForRun(
                        './patch.wasm',
                        // Comment this if you don't need to receive messages from the patch
                        receiveMsgFromWebPd,
                    ),
                )
                webpdNode.connect(audioContext.destination)

                // Comment this if you don't need audio input
                // const sourceNode = audioContext.createMediaStreamSource(stream)
                // sourceNode.connect(webpdNode)

                // Hide the start button
                startButton.style.display = 'none'
            }

            startButton.onclick = startApp

            initApp().
                then(() => {
                    // console.log('App initialized')
                })

            
            // ------------- 2. SENDING MESSAGES FROM JAVASCRIPT TO THE PATCH
            // Use the function sendMsgToWebPd to send a message from JavaScript to an object inside your patch.
            // 
            // Parameters : 
            // - nodeId: the ID of the object you want to send a message to. 
            //          This ID is a string that has been assigned by WebPd at compilation.
            //          You can find below the list of available IDs with hints to help you 
            //          identify the object you want to interact with.
            // - portletId : the ID of the object portlet to which the message should be sent. 
            // - message : the message to send. This must be a list of strings and / or numbers.
            // 
            // Examples :
            // - sending a message to a bang node of ID 'n_0_1' :
            //          sendMsgToWebPd('n_0_1', '0', ['bang'])
            // - sending a message to a number object of ID 'n_0_2' :
            //          sendMsgToWebPd('n_0_2', '0', [123])
            // 
            const sendMsgToWebPd = (nodeId, portletId, message) => {
                webpdNode.port.postMessage({
                    type: 'io:messageReceiver',
                    payload: {
                        nodeId,
                        portletId,
                        message,
                    },
                })
            }
            


            // Here is an index of objects IDs to which you can send messages, with hints so you can find the right ID.
            // Note that by default only GUI objects (bangs, sliders, etc ...) are available.
            //  - nodeId "n_0_0" portletId "0"
            //      * type "msg"
            //      * position 509 -44
            
            //  - nodeId "n_0_1" portletId "0"
            //      * type "msg"
            //      * position 648 -44
            
            //  - nodeId "n_0_2" portletId "0"
            //      * type "msg"
            //      * position 586 -44
            
            //  - nodeId "n_0_3" portletId "0"
            //      * type "msg"
            //      * position 698 -44
            
            //  - nodeId "n_0_4" portletId "0"
            //      * type "msg"
            //      * position 772 -44
            
            //  - nodeId "n_0_5" portletId "0"
            //      * type "msg"
            //      * position 1004 -44
            
            //  - nodeId "n_0_6" portletId "0"
            //      * type "msg"
            //      * position 929 -44
            
            //  - nodeId "n_0_7" portletId "0"
            //      * type "msg"
            //      * position 842 -44
            
            //  - nodeId "n_0_9" portletId "0"
            //      * type "hsl"
            //      * position 777 553
            
            //  - nodeId "n_0_10" portletId "0"
            //      * type "msg"
            //      * position 453 -44
            
            //  - nodeId "n_0_11" portletId "0"
            //      * type "msg"
            //      * position 396 -44
            
            //  - nodeId "n_0_13" portletId "0"
            //      * type "bang"
            //      * position 1082 217
            
            //  - nodeId "n_0_15" portletId "0"
            //      * type "msg"
            //      * position 541 253
            
            //  - nodeId "n_0_16" portletId "0"
            //      * type "msg"
            //      * position 586 253
            
            //  - nodeId "n_0_17" portletId "0"
            //      * type "msg"
            //      * position 1082 356
            
            //  - nodeId "n_0_18" portletId "0"
            //      * type "msg"
            //      * position 676 253
            
            //  - nodeId "n_0_23" portletId "0"
            //      * type "tgl"
            //      * position 1308 229
            
            //  - nodeId "n_0_25" portletId "0"
            //      * type "floatatom"
            //      * position 1419 229
            
            //  - nodeId "n_0_28" portletId "0"
            //      * type "tgl"
            //      * position 1127 613
            
            //  - nodeId "n_0_30" portletId "0"
            //      * type "tgl"
            //      * position 1195 613
            
            //  - nodeId "n_0_32" portletId "0"
            //      * type "tgl"
            //      * position 1263 613
            
            //  - nodeId "n_0_34" portletId "0"
            //      * type "tgl"
            //      * position 1331 613
            
            //  - nodeId "n_0_36" portletId "0"
            //      * type "tgl"
            //      * position 1398 613
            
            //  - nodeId "n_0_38" portletId "0"
            //      * type "tgl"
            //      * position 1466 613
            
            //  - nodeId "n_0_40" portletId "0"
            //      * type "tgl"
            //      * position 1534 613
            
            //  - nodeId "n_0_42" portletId "0"
            //      * type "tgl"
            //      * position 1602 613
            
            //  - nodeId "n_0_44" portletId "0"
            //      * type "msg"
            //      * position 364 191
            
            //  - nodeId "n_0_46" portletId "0"
            //      * type "msg"
            //      * position 287 253
            
            //  - nodeId "n_0_47" portletId "0"
            //      * type "msg"
            //      * position 329 253
            
            //  - nodeId "n_0_48" portletId "0"
            //      * type "msg"
            //      * position 392 253
            
            //  - nodeId "n_0_49" portletId "0"
            //      * type "msg"
            //      * position 459 253
            
            //  - nodeId "n_0_50" portletId "0"
            //      * type "msg"
            //      * position 586 181
            
            //  - nodeId "n_0_51" portletId "0"
            //      * type "msg"
            //      * position 628 253
            
            //  - nodeId "n_0_52" portletId "0"
            //      * type "msg"
            //      * position 1496 91
            
            //  - nodeId "n_0_55" portletId "0"
            //      * type "bang"
            //      * position 1261 499
            
            //  - nodeId "n_0_58" portletId "0"
            //      * type "msg"
            //      * position 862 181
            
            //  - nodeId "n_0_59" portletId "0"
            //      * type "msg"
            //      * position 325 -44
            
            //  - nodeId "n_0_60" portletId "0"
            //      * type "msg"
            //      * position 849 253
            
            //  - nodeId "n_0_61" portletId "0"
            //      * type "msg"
            //      * position 900 253
            
            //  - nodeId "n_0_62" portletId "0"
            //      * type "msg"
            //      * position 933 253
            
            //  - nodeId "n_0_63" portletId "0"
            //      * type "msg"
            //      * position 974 253
            
            //  - nodeId "n_0_67" portletId "0"
            //      * type "msg"
            //      * position 877 514
            
            //  - nodeId "n_0_70" portletId "0"
            //      * type "tgl"
            //      * position 1747 613
            
            //  - nodeId "n_0_72" portletId "0"
            //      * type "tgl"
            //      * position 1815 613
            
            //  - nodeId "n_0_74" portletId "0"
            //      * type "tgl"
            //      * position 1883 613
            
            //  - nodeId "n_0_76" portletId "0"
            //      * type "tgl"
            //      * position 1951 613
            
            //  - nodeId "n_0_78" portletId "0"
            //      * type "tgl"
            //      * position 2018 613
            
            //  - nodeId "n_0_80" portletId "0"
            //      * type "tgl"
            //      * position 2086 613
            
            //  - nodeId "n_0_82" portletId "0"
            //      * type "tgl"
            //      * position 2154 613
            
            //  - nodeId "n_0_84" portletId "0"
            //      * type "tgl"
            //      * position 2222 613
            
            //  - nodeId "n_0_90" portletId "0"
            //      * type "bang"
            //      * position 2428 288
            
            //  - nodeId "n_0_94" portletId "0"
            //      * type "hsl"
            //      * position 2476 530
            
            //  - nodeId "n_0_95" portletId "0"
            //      * type "msg"
            //      * position 2517 492
            
            //  - nodeId "n_0_96" portletId "0"
            //      * type "msg"
            //      * position 2420 356
            
            //  - nodeId "n_0_99" portletId "0"
            //      * type "tgl"
            //      * position 1868 1230
            
            //  - nodeId "n_0_101" portletId "0"
            //      * type "tgl"
            //      * position 1936 1230
            
            //  - nodeId "n_0_103" portletId "0"
            //      * type "tgl"
            //      * position 2004 1230
            
            //  - nodeId "n_0_105" portletId "0"
            //      * type "tgl"
            //      * position 2072 1230
            
            //  - nodeId "n_0_107" portletId "0"
            //      * type "tgl"
            //      * position 2139 1230
            
            //  - nodeId "n_0_109" portletId "0"
            //      * type "tgl"
            //      * position 2207 1230
            
            //  - nodeId "n_0_111" portletId "0"
            //      * type "tgl"
            //      * position 2275 1230
            
            //  - nodeId "n_0_113" portletId "0"
            //      * type "tgl"
            //      * position 2343 1230
            
            //  - nodeId "n_0_115" portletId "0"
            //      * type "bang"
            //      * position 2549 905
            
            //  - nodeId "n_0_119" portletId "0"
            //      * type "hsl"
            //      * position 2619 1147
            
            //  - nodeId "n_0_120" portletId "0"
            //      * type "msg"
            //      * position 2638 1109
            
            //  - nodeId "n_0_124" portletId "0"
            //      * type "msg"
            //      * position 2541 973
            
            //  - nodeId "n_0_128" portletId "0"
            //      * type "tgl"
            //      * position 930 1280
            
            //  - nodeId "n_0_130" portletId "0"
            //      * type "tgl"
            //      * position 998 1280
            
            //  - nodeId "n_0_132" portletId "0"
            //      * type "tgl"
            //      * position 1066 1280
            
            //  - nodeId "n_0_134" portletId "0"
            //      * type "tgl"
            //      * position 1134 1280
            
            //  - nodeId "n_0_136" portletId "0"
            //      * type "tgl"
            //      * position 1201 1280
            
            //  - nodeId "n_0_138" portletId "0"
            //      * type "tgl"
            //      * position 1269 1280
            
            //  - nodeId "n_0_140" portletId "0"
            //      * type "tgl"
            //      * position 1337 1280
            
            //  - nodeId "n_0_142" portletId "0"
            //      * type "tgl"
            //      * position 1405 1280
            
            //  - nodeId "n_0_144" portletId "0"
            //      * type "bang"
            //      * position 1611 955
            
            //  - nodeId "n_0_148" portletId "0"
            //      * type "hsl"
            //      * position 1678 1197
            
            //  - nodeId "n_0_149" portletId "0"
            //      * type "msg"
            //      * position 1700 1159
            
            //  - nodeId "n_0_158" portletId "0"
            //      * type "tgl"
            //      * position -157 674
            
            //  - nodeId "n_0_160" portletId "0"
            //      * type "tgl"
            //      * position -89 674
            
            //  - nodeId "n_0_162" portletId "0"
            //      * type "tgl"
            //      * position -21 674
            
            //  - nodeId "n_0_164" portletId "0"
            //      * type "tgl"
            //      * position 47 674
            
            //  - nodeId "n_0_166" portletId "0"
            //      * type "tgl"
            //      * position 114 674
            
            //  - nodeId "n_0_168" portletId "0"
            //      * type "tgl"
            //      * position 182 674
            
            //  - nodeId "n_0_170" portletId "0"
            //      * type "tgl"
            //      * position 250 674
            
            //  - nodeId "n_0_172" portletId "0"
            //      * type "tgl"
            //      * position 318 674
            
            //  - nodeId "n_0_177" portletId "0"
            //      * type "hsl"
            //      * position 50 365
            
            //  - nodeId "n_0_178" portletId "0"
            //      * type "bang"
            //      * position 63 138
            
            //  - nodeId "n_0_185" portletId "0"
            //      * type "msg"
            //      * position 22 191
            
            //  - nodeId "n_0_193" portletId "0"
            //      * type "msg"
            //      * position 93 328
            
            //  - nodeId "n_0_196" portletId "0"
            //      * type "msg"
            //      * position 1603 1023
            
            //  - nodeId "n_0_201" portletId "0"
            //      * type "bang"
            //      * position 1308 163
            
            //  - nodeId "n_0_209" portletId "0"
            //      * type "msg"
            //      * position 1663 492
            
            //  - nodeId "n_0_210" portletId "0"
            //      * type "msg"
            //      * position 2173 530
            
            //  - nodeId "n_0_211" portletId "0"
            //      * type "msg"
            //      * position 2248 1122
            
            //  - nodeId "n_0_212" portletId "0"
            //      * type "msg"
            //      * position 1352 1183
            
            //  - nodeId "n_0_213" portletId "0"
            //      * type "msg"
            //      * position 338 566
            
            //  - nodeId "n_0_214" portletId "0"
            //      * type "msg"
            //      * position 1386 104
            
            //  - nodeId "n_0_222" portletId "0"
            //      * type "hsl"
            //      * position 899 944
            
            //  - nodeId "n_0_224" portletId "0"
            //      * type "msg"
            //      * position 896 896
            
            //  - nodeId "n_0_26" portletId "0"
            //      * type "send"
            //      * send "changeChord"
            
            //  - nodeId "n_0_43" portletId "0"
            //      * type "send"
            //      * send "changeChord"
            
            //  - nodeId "n_0_53" portletId "0"
            //      * type "send"
            //      * send "playChord"
            
            //  - nodeId "n_0_85" portletId "0"
            //      * type "send"
            //      * send "currentStep"
            
            //  - nodeId "n_0_87" portletId "0"
            //      * type "send"
            //      * send "playHihat"
            
            //  - nodeId "n_0_121" portletId "0"
            //      * type "send"
            //      * send "playKick"
            
            //  - nodeId "n_0_151" portletId "0"
            //      * type "send"
            //      * send "playSnare"
            
            //  - nodeId "n_0_174" portletId "0"
            //      * type "send"
            //      * send "playBass"
            
            //  - nodeId "n_0_181" portletId "0"
            //      * type "send"
            //      * send "bassNote"
            
            //  - nodeId "n_0_187" portletId "0"
            //      * type "send"
            //      * send "startPatch"
            

            // ------------- 3. SENDING MESSAGES FROM THE PATCH TO JAVASCRIPT
            // Use the function receiveMsgFromWebPd to receive a message from an object inside your patch.
            // 
            // Parameters : 
            // - nodeId: the ID of the object that is sending a message. 
            //          This ID is a string that has been assigned by WebPd at compilation.
            //          You can find below the list of available IDs with hints to help you 
            //          identify the object you want to interact with.
            // - portletId : the ID of the object portlet that is sending the message.
            // - message : the message that was sent. It is a list of strings and / or numbers.

            const DEBUG_PD = true;

            const receiveMsgFromWebPd = (nodeId, portletId, message) => {

                // if(DEBUG_PD) console.log(nodeId, message);
                if(typeof onPdMessage === 'function') onPdMessage(nodeId, message);

                // if (nodeId === "n_0_0" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_0" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 509 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_1" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_1" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 648 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_2" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_2" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 586 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_3" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_3" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 698 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_4" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_4" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 772 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_5" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_5" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1004 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_6" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_6" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 929 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_7" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_7" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 842 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_9" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_9" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 777 553\n'
                //     )
                // }
                // if (nodeId === "n_0_10" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_10" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 453 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_11" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_11" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 396 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_13" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_13" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 1082 217\n'
                //     )
                // }
                // if (nodeId === "n_0_15" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_15" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 541 253\n'
                //     )
                // }
                // if (nodeId === "n_0_16" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_16" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 586 253\n'
                //     )
                // }
                // if (nodeId === "n_0_17" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_17" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1082 356\n'
                //     )
                // }
                // if (nodeId === "n_0_18" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_18" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 676 253\n'
                //     )
                // }
                // if (nodeId === "n_0_23" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_23" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1308 229\n'
                //     )
                // }
                // if (nodeId === "n_0_25" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_25" portletId "0"\n'
                //         + '	* type "floatatom"\n'
                //         + '	* position 1419 229\n'
                //     )
                // }
                // if (nodeId === "n_0_28" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_28" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1127 613\n'
                //     )
                // }
                // if (nodeId === "n_0_30" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_30" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1195 613\n'
                //     )
                // }
                // if (nodeId === "n_0_32" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_32" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1263 613\n'
                //     )
                // }
                // if (nodeId === "n_0_34" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_34" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1331 613\n'
                //     )
                // }
                // if (nodeId === "n_0_36" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_36" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1398 613\n'
                //     )
                // }
                // if (nodeId === "n_0_38" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_38" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1466 613\n'
                //     )
                // }
                // if (nodeId === "n_0_40" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_40" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1534 613\n'
                //     )
                // }
                // if (nodeId === "n_0_42" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_42" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1602 613\n'
                //     )
                // }
                // if (nodeId === "n_0_44" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_44" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 364 191\n'
                //     )
                // }
                // if (nodeId === "n_0_46" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_46" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 287 253\n'
                //     )
                // }
                // if (nodeId === "n_0_47" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_47" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 329 253\n'
                //     )
                // }
                // if (nodeId === "n_0_48" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_48" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 392 253\n'
                //     )
                // }
                // if (nodeId === "n_0_49" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_49" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 459 253\n'
                //     )
                // }
                // if (nodeId === "n_0_50" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_50" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 586 181\n'
                //     )
                // }
                // if (nodeId === "n_0_51" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_51" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 628 253\n'
                //     )
                // }
                // if (nodeId === "n_0_52" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_52" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1496 91\n'
                //     )
                // }
                // if (nodeId === "n_0_55" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_55" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 1261 499\n'
                //     )
                // }
                // if (nodeId === "n_0_58" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_58" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 862 181\n'
                //     )
                // }
                // if (nodeId === "n_0_59" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_59" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 325 -44\n'
                //     )
                // }
                // if (nodeId === "n_0_60" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_60" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 849 253\n'
                //     )
                // }
                // if (nodeId === "n_0_61" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_61" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 900 253\n'
                //     )
                // }
                // if (nodeId === "n_0_62" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_62" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 933 253\n'
                //     )
                // }
                // if (nodeId === "n_0_63" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_63" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 974 253\n'
                //     )
                // }
                // if (nodeId === "n_0_67" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_67" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 877 514\n'
                //     )
                // }
                // if (nodeId === "n_0_70" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_70" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1747 613\n'
                //     )
                // }
                // if (nodeId === "n_0_72" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_72" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1815 613\n'
                //     )
                // }
                // if (nodeId === "n_0_74" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_74" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1883 613\n'
                //     )
                // }
                // if (nodeId === "n_0_76" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_76" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1951 613\n'
                //     )
                // }
                // if (nodeId === "n_0_78" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_78" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2018 613\n'
                //     )
                // }
                // if (nodeId === "n_0_80" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_80" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2086 613\n'
                //     )
                // }
                // if (nodeId === "n_0_82" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_82" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2154 613\n'
                //     )
                // }
                // if (nodeId === "n_0_84" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_84" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2222 613\n'
                //     )
                // }
                // if (nodeId === "n_0_90" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_90" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 2428 288\n'
                //     )
                // }
                // if (nodeId === "n_0_94" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_94" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 2476 530\n'
                //     )
                // }
                // if (nodeId === "n_0_95" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_95" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2517 492\n'
                //     )
                // }
                // if (nodeId === "n_0_96" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_96" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2420 356\n'
                //     )
                // }
                // if (nodeId === "n_0_99" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_99" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1868 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_101" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_101" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1936 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_103" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_103" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2004 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_105" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_105" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2072 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_107" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_107" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2139 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_109" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_109" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2207 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_111" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_111" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2275 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_113" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_113" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 2343 1230\n'
                //     )
                // }
                // if (nodeId === "n_0_115" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_115" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 2549 905\n'
                //     )
                // }
                // if (nodeId === "n_0_119" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_119" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 2619 1147\n'
                //     )
                // }
                // if (nodeId === "n_0_120" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_120" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2638 1109\n'
                //     )
                // }
                // if (nodeId === "n_0_124" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_124" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2541 973\n'
                //     )
                // }
                // if (nodeId === "n_0_128" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_128" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 930 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_130" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_130" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 998 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_132" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_132" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1066 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_134" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_134" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1134 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_136" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_136" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1201 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_138" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_138" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1269 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_140" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_140" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1337 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_142" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_142" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 1405 1280\n'
                //     )
                // }
                // if (nodeId === "n_0_144" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_144" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 1611 955\n'
                //     )
                // }
                // if (nodeId === "n_0_148" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_148" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 1678 1197\n'
                //     )
                // }
                // if (nodeId === "n_0_149" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_149" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1700 1159\n'
                //     )
                // }
                // if (nodeId === "n_0_158" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_158" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position -157 674\n'
                //     )
                // }
                // if (nodeId === "n_0_160" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_160" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position -89 674\n'
                //     )
                // }
                // if (nodeId === "n_0_162" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_162" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position -21 674\n'
                //     )
                // }
                // if (nodeId === "n_0_164" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_164" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 47 674\n'
                //     )
                // }
                // if (nodeId === "n_0_166" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_166" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 114 674\n'
                //     )
                // }
                // if (nodeId === "n_0_168" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_168" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 182 674\n'
                //     )
                // }
                // if (nodeId === "n_0_170" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_170" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 250 674\n'
                //     )
                // }
                // if (nodeId === "n_0_172" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_172" portletId "0"\n'
                //         + '	* type "tgl"\n'
                //         + '	* position 318 674\n'
                //     )
                // }
                // if (nodeId === "n_0_177" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_177" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 50 365\n'
                //     )
                // }
                // if (nodeId === "n_0_178" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_178" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 63 138\n'
                //     )
                // }
                // if (nodeId === "n_0_185" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_185" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 22 191\n'
                //     )
                // }
                // if (nodeId === "n_0_193" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_193" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 93 328\n'
                //     )
                // }
                // if (nodeId === "n_0_196" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_196" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1603 1023\n'
                //     )
                // }
                // if (nodeId === "n_0_201" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_201" portletId "0"\n'
                //         + '	* type "bang"\n'
                //         + '	* position 1308 163\n'
                //     )
                // }
                // if (nodeId === "n_0_209" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_209" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1663 492\n'
                //     )
                // }
                // if (nodeId === "n_0_210" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_210" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2173 530\n'
                //     )
                // }
                // if (nodeId === "n_0_211" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_211" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 2248 1122\n'
                //     )
                // }
                // if (nodeId === "n_0_212" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_212" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1352 1183\n'
                //     )
                // }
                // if (nodeId === "n_0_213" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_213" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 338 566\n'
                //     )
                // }
                // if (nodeId === "n_0_214" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_214" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 1386 104\n'
                //     )
                // }
                // if (nodeId === "n_0_222" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_222" portletId "0"\n'
                //         + '	* type "hsl"\n'
                //         + '	* position 899 944\n'
                //     )
                // }
                // if (nodeId === "n_0_224" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_224" portletId "0"\n'
                //         + '	* type "msg"\n'
                //         + '	* position 896 896\n'
                //     )
                // }
                // if (nodeId === "n_0_45" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_45" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "changeChord"'
                //     )
                // }
                // if (nodeId === "n_0_54" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_54" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "playChord"'
                //     )
                // }
                // if (nodeId === "n_0_86" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_86" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "currentStep"'
                //     )
                // }
                // if (nodeId === "n_0_88" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_88" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "playHihat"'
                //     )
                // }
                // if (nodeId === "n_0_114" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_114" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "currentStep"'
                //     )
                // }
                // if (nodeId === "n_0_122" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_122" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "playKick"'
                //     )
                // }
                // if (nodeId === "n_0_143" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_143" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "currentStep"'
                //     )
                // }
                // if (nodeId === "n_0_150" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_150" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "playSnare"'
                //     )
                // }
                // if (nodeId === "n_0_173" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_173" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "currentStep"'
                //     )
                // }
                // if (nodeId === "n_0_175" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_175" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "playBass"'
                //     )
                // }
                // if (nodeId === "n_0_182" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_182" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "bassNote"'
                //     )
                // }
                // if (nodeId === "n_0_188" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_188" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_189" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_189" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_190" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_190" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_191" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_191" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_192" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_192" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_202" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_202" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_203" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_203" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_204" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_204" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_205" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_205" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_206" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_206" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_207" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_207" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_208" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_208" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }
                // if (nodeId === "n_0_223" && portletId === "0") {
                //     console.log('Message received from :\n'
                //         + '	* nodeId "n_0_223" portletId "0"\n'
                //         + '	* type "receive"\n'
                //         + '	* receive "startPatch"'
                //     )
                // }                
            }