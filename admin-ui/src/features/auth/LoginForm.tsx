'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Shield, Loader2 } from 'lucide-react';

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<any>;
  isLoading: boolean;
  errorMsg: string | null;
}

export function LoginForm({ onSubmit, isLoading, errorMsg }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    onSubmit(email, password);
  };

  return (
    <Card className="w-full max-w-md border border-border bg-card shadow-2xl backdrop-blur-md">
      <CardHeader className="space-y-2 text-center pb-8">
        <div className="flex justify-center mb-2">
          <div className="rounded-full bg-primary/10 p-3 text-primary animate-pulse">
            <Shield className="h-8 w-8" />
          </div>
        </div>
        <CardTitle className="text-3xl font-extrabold tracking-tight">Hermes Admin</CardTitle>
        <CardDescription className="text-muted-foreground text-sm">
          Secure administrative gate control. Sign in with credentials.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive font-medium animate-shake">
              {errorMsg}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@hermes.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background/50 focus-visible:ring-primary border-muted"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Password
              </Label>
            </div>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background/50 focus-visible:ring-primary border-muted"
              disabled={isLoading}
            />
          </div>
          <Button 
            type="submit" 
            className="w-full font-bold shadow-lg hover:shadow-primary/20 transition-all duration-300 h-11"
            disabled={isLoading || !email || !password}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
