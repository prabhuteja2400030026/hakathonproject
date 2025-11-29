import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle, MessageSquare, LogOut } from 'lucide-react';

export function ThankYouPage({ onSubmitAnother, onLogout }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-center">Thank You!</CardTitle>
          <CardDescription className="text-center">
            Your feedback has been submitted successfully. Your input helps us improve the quality of education.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={onSubmitAnother} className="w-full">
            <MessageSquare className="w-4 h-4 mr-2" />
            Submit Another Feedback
          </Button>
          <Button onClick={onLogout} variant="outline" className="w-full">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}