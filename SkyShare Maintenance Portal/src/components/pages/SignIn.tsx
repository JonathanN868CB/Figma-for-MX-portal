import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import skyShareLogo from 'figma:asset/190657de16337880a1610b718cddc2e9ac80c3df.png';

interface SignInProps {
  onSignIn: () => void;
}

export function SignIn({ onSignIn }: SignInProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <ImageWithFallback 
              src={skyShareLogo} 
              alt="SkyShare Logo" 
              className="h-[3.54rem] w-auto"
            />
          </div>
          <div>
            <CardTitle className="text-2xl text-skyshare-black">Maintenance Portal</CardTitle>
            <CardDescription className="text-base mt-2">
              The home base for SkyShare Maintenance
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={onSignIn} 
            className="w-full bg-skyshare-red hover:bg-skyshare-red-light text-white shadow-lg"
            size="lg"
          >
            Continue with Google
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Access restricted to @skyshare.com email addresses
          </p>
        </CardContent>
      </Card>
    </div>
  );
}