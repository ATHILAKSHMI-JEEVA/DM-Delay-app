import React, { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Button } from './ui/button';

const MessageForm = () => {
  const [message, setMessage] = useState<string>('');
  const [delay, setDelay] = useState<number>(10);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sendMessage, setSendMessage] = useState<string>('');

  const handleSend = () => {
    setIsSending(true);
    const id = setTimeout(() => {
      setSendMessage(message);
      setIsSending(false);
      setMessage('');
    }, delay * 1000);
    setTimerId(id);
  };

  const handleCancel = () => {
    if (timerId) {
      clearTimeout(timerId);
      setIsSending(false);
      setSendMessage('');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow bg-white space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">DM Delay Button</h2>

      <Textarea
        placeholder="Type your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <Input
        type="number"
        placeholder="Delay in seconds"
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />

      {!isSending ? (
        <Button className="w-full" onClick={handleSend}>
          Send with delay
        </Button>
      ) : (
        <Button className="w-full" variant="destructive" onClick={handleCancel}>
          Cancel sending
        </Button>
      )}

      {sendMessage && (
        <div className="bg-green-100 border rounded p-3 text-green-900">
          <p className="font-semibold">Message Status:</p>
          <p>{sendMessage}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;
