import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface VoiceCommand {
  command: string;
  action: string;
  parameters?: { [key: string]: any };
}

interface VoiceCommandAgentProps {
  onCommand?: (command: VoiceCommand) => void;
  onChainSelect?: (chain: string) => void;
  onGasTransfer?: (amount: string, chain: string) => void;
}

// Google Speech Recognition API Key (from requirements)
const API_KEY = 'AIzaSyD5VbSnhEm7DqrQ5HhNED4uq8P0unPGUpk';

const VoiceCommandAgent: React.FC<VoiceCommandAgentProps> = ({
  onCommand,
  onChainSelect,
  onGasTransfer
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lastCommand, setLastCommand] = useState<VoiceCommand | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Check browser support for Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      
      // Configure speech recognition
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        
        for (let i = 0; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          setTranscript(finalTranscript);
          processVoiceCommand(finalTranscript.toLowerCase().trim());
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
    }
  }, []);

  // Voice command processing with simple keyword matching
  const processVoiceCommand = useCallback((text: string) => {
    console.log('Processing voice command:', text);
    
    // Command patterns with simple keyword matching
    const commandPatterns = [
      {
        pattern: /send gas to (monad|base|optimism|world|flare)/i,
        action: 'send_gas',
        extract: (match: RegExpMatchArray) => ({ chain: match[1].toLowerCase() })
      },
      {
        pattern: /transfer gas (fees|to) (monad|base|optimism|world|flare)/i,
        action: 'transfer_gas',
        extract: (match: RegExpMatchArray) => ({ chain: match[2].toLowerCase() })
      },
      {
        pattern: /select chain (monad|base|optimism|world|flare)/i,
        action: 'select_chain',
        extract: (match: RegExpMatchArray) => ({ chain: match[1].toLowerCase() })
      },
      {
        pattern: /send ([\d.]+) (eth|ether) to (monad|base|optimism|world|flare)/i,
        action: 'send_amount',
        extract: (match: RegExpMatchArray) => ({ 
          amount: match[1],
          token: match[2],
          chain: match[3].toLowerCase() 
        })
      },
      {
        pattern: /schedule (daily|weekly) gas to (monad|base|optimism|world|flare)/i,
        action: 'schedule_recurring',
        extract: (match: RegExpMatchArray) => ({ 
          frequency: match[1],
          chain: match[2].toLowerCase() 
        })
      },
      {
        pattern: /auto disperse gas/i,
        action: 'auto_disperse',
        extract: () => ({})
      }
    ];

    // Find matching command pattern
    for (const pattern of commandPatterns) {
      const match = text.match(pattern.pattern);
      if (match) {
        const parameters = pattern.extract(match);
        const command: VoiceCommand = {
          command: text,
          action: pattern.action,
          parameters
        };
        
        setLastCommand(command);
        executeCommand(command);
        break;
      }
    }
  }, [onCommand, onChainSelect, onGasTransfer]);

  // Execute the parsed command
  const executeCommand = (command: VoiceCommand) => {
    console.log('Executing command:', command);
    
    switch (command.action) {
      case 'send_gas':
      case 'transfer_gas':
        if (command.parameters?.chain) {
          onChainSelect?.(command.parameters.chain);
          speak(`Selected ${command.parameters.chain} chain for gas transfer`);
        }
        break;
        
      case 'select_chain':
        if (command.parameters?.chain) {
          onChainSelect?.(command.parameters.chain);
          speak(`Chain selected: ${command.parameters.chain}`);
        }
        break;
        
      case 'send_amount':
        if (command.parameters?.amount && command.parameters?.chain) {
          onGasTransfer?.(command.parameters.amount, command.parameters.chain);
          speak(`Sending ${command.parameters.amount} ETH to ${command.parameters.chain}`);
        }
        break;
        
      case 'schedule_recurring':
        speak(`Setting up ${command.parameters?.frequency} gas transfers to ${command.parameters?.chain}`);
        break;
        
      case 'auto_disperse':
        speak('Setting up automatic gas distribution across multiple chains');
        break;
        
      default:
        speak('Command not recognized. Try saying "send gas to monad" or "select chain base"');
    }

    // Call the callback with the command
    onCommand?.(command);
  };

  // Text-to-speech for feedback
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Start/stop voice recognition
  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setTranscript('');
      recognitionRef.current.start();
    }
  };

  if (!isSupported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center text-yellow-800">
          <MicOff className="h-5 w-5 mr-2" />
          <span className="text-sm font-medium">
            Speech recognition not supported in this browser
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Voice Commands</h3>
        <div className="flex items-center space-x-2">
          <Volume2 className="h-4 w-4 text-gray-500" />
          <span className="text-sm text-gray-500">Voice feedback enabled</span>
        </div>
      </div>

      {/* Voice Control Button */}
      <div className="flex flex-col items-center mb-6">
        <button
          onClick={toggleListening}
          className={`
            w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 mb-3
            ${isListening 
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse shadow-lg' 
              : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg'
            }
          `}
        >
          {isListening ? (
            <MicOff className="h-8 w-8" />
          ) : (
            <Mic className="h-8 w-8" />
          )}
        </button>
        <p className="text-sm text-gray-600 text-center">
          {isListening ? 'Listening... Click to stop' : 'Click to start voice commands'}
        </p>
      </div>

      {/* Transcript Display */}
      {transcript && (
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="text-sm text-gray-600 mb-1">You said:</div>
          <div className="text-gray-900 font-medium">{transcript}</div>
        </div>
      )}

      {/* Last Command Display */}
      {lastCommand && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <div className="text-sm text-green-700 mb-1">Last command executed:</div>
          <div className="text-green-900 font-medium">{lastCommand.action.replace('_', ' ')}</div>
          {lastCommand.parameters && (
            <div className="text-xs text-green-600 mt-1">
              {Object.entries(lastCommand.parameters).map(([key, value]) => (
                <span key={key} className="mr-2">{key}: {value}</span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Supported Commands */}
      <div className="border-t pt-4">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Supported Voice Commands:</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="bg-blue-50 p-2 rounded">
              <span className="font-medium">"Send gas to monad"</span>
              <br />
              <span className="text-xs">Select chain for transfer</span>
            </div>
            <div className="bg-blue-50 p-2 rounded">
              <span className="font-medium">"Transfer gas fees"</span>
              <br />
              <span className="text-xs">Initiate gas transfer</span>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <span className="font-medium">"Select chain base"</span>
              <br />
              <span className="text-xs">Switch to Base network</span>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <span className="font-medium">"Send 0.1 eth to optimism"</span>
              <br />
              <span className="text-xs">Send specific amount</span>
            </div>
            <div className="bg-orange-50 p-2 rounded">
              <span className="font-medium">"Schedule daily gas"</span>
              <br />
              <span className="text-xs">Set up recurring transfers</span>
            </div>
            <div className="bg-orange-50 p-2 rounded">
              <span className="font-medium">"Auto disperse gas"</span>
              <br />
              <span className="text-xs">Multi-chain distribution</span>
            </div>
          </div>
        </div>
      </div>

      {/* Supported Chains */}
      <div className="mt-4 pt-4 border-t">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Supported Chains:</h4>
        <div className="flex flex-wrap gap-2">
          {['Monad', 'Base', 'Optimism', 'World', 'Flare'].map((chain) => (
            <span
              key={chain}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
            >
              {chain}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandAgent;