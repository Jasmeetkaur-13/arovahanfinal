"use client"

import { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/hooks/use-toast";
import { User, Mail, Phone, Camera, X, Moon, Sun, Monitor, Shield, Key, Smartphone, LogOut } from "lucide-react";

export default function SettingsPage() {
    const [theme, setTheme] = useState("light");
    const [accentColor, setAccentColor] = useState("#0B4F6C");
    const [profileData, setProfileData] = useState({
        name: "Admin User",
        email: "admin@arovahan.com",
        phone: "+91 9876543210",
        photoURL: ""
    });
    const [notifications, setNotifications] = useState({
        inApp: true,
        email: false,
        push: false
    });
    const [mfaEnabled, setMfaEnabled] = useState(false);
    const [passwordPolicy, setPasswordPolicy] = useState({
        minLength: 8,
        requireUppercase: true,
        requireLowercase: true,
        requireNumbers: true,
        requireSpecialChars: false
    });
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your changes have been saved successfully.",
        });
    }

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast({
                    title: "File too large",
                    description: "Please select an image smaller than 5MB.",
                    variant: "destructive"
                });
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    const handleRemoveImage = () => {
        setProfileImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }

    const getInitials = (name: string) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    const devices = [
        { id: '1', name: 'Windows PC', location: 'Mumbai, India', lastActive: '2 hours ago', current: true },
        { id: '2', name: 'iPhone 14', location: 'Mumbai, India', lastActive: '5 days ago', current: false },
        { id: '3', name: 'MacBook Pro', location: 'Pune, India', lastActive: '2 weeks ago', current: false },
    ];

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Settings</h1>

            {/* General Section - Profile */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <h2 className="text-lg font-semibold">General</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage your profile information and account settings.
                    </p>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>Update your personal information and profile photo.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Profile Photo Section */}
                            <div className="flex items-start gap-6">
                                <div className="relative">
                                    <Avatar className="h-24 w-24">
                                        <AvatarImage src={profileImage || profileData.photoURL || ''} alt={profileData.name} />
                                        <AvatarFallback className="text-2xl">{getInitials(profileData.name)}</AvatarFallback>
                                    </Avatar>
                                </div>
                                <div className="flex-1 space-y-3">
                                    <div>
                                        <Label className="text-sm font-medium">Profile Photo</Label>
                                        <p className="text-xs text-muted-foreground mb-3">
                                            Upload a new profile photo. JPG, PNG or GIF. Max size 5MB.
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                                id="profile-upload"
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="gap-2"
                                            >
                                                <Camera className="h-4 w-4" />
                                                Upload Photo
                                            </Button>
                                            {profileImage && (
                                                <>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => fileInputRef.current?.click()}
                                                        className="gap-2"
                                                    >
                                                        Change
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={handleRemoveImage}
                                                        className="gap-2 text-destructive hover:text-destructive"
                                                    >
                                                        <X className="h-4 w-4" />
                                                        Remove
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* Profile Fields */}
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        Name
                                    </Label>
                                    <Input
                                        id="name"
                                        value={profileData.name}
                                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4" />
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profileData.email}
                                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="phone" className="flex items-center gap-2">
                                        <Phone className="h-4 w-4" />
                                        Phone
                                    </Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Appearance Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <h2 className="text-lg font-semibold">Appearance</h2>
                    <p className="text-sm text-muted-foreground">
                        Customize the look and feel of the application.
                    </p>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Theme & Colors</CardTitle>
                            <CardDescription>Personalize your interface appearance.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <Label htmlFor="theme" className="font-medium flex items-center gap-2">
                                    <Monitor className="h-4 w-4" />
                                    Theme
                                </Label>
                                <div className="flex items-center gap-3">
                                    <Button
                                        variant={theme === "light" ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setTheme("light")}
                                        className="gap-2"
                                    >
                                        <Sun className="h-4 w-4" />
                                        Light
                                    </Button>
                                    <Button
                                        variant={theme === "dark" ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setTheme("dark")}
                                        className="gap-2"
                                    >
                                        <Moon className="h-4 w-4" />
                                        Dark
                                    </Button>
                                    <Button
                                        variant={theme === "system" ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setTheme("system")}
                                        className="gap-2"
                                    >
                                        <Monitor className="h-4 w-4" />
                                        System
                                    </Button>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                                <div>
                                    <Label htmlFor="accent-color" className="font-medium">Accent Color</Label>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Choose your preferred accent color for the interface.
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <Input
                                            id="accent-color"
                                            type="color"
                                            value={accentColor}
                                            onChange={(e) => setAccentColor(e.target.value)}
                                            className="w-16 h-16 p-1 cursor-pointer rounded-lg border-2"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <Input
                                            type="text"
                                            value={accentColor}
                                            onChange={(e) => {
                                                if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                                                    setAccentColor(e.target.value);
                                                }
                                            }}
                                            placeholder="#0B4F6C"
                                            className="font-mono"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setAccentColor("#0B4F6C")}
                                        >
                                            Reset
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Notifications Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <h2 className="text-lg font-semibold">Notifications</h2>
                    <p className="text-sm text-muted-foreground">
                        Configure how you receive notifications.
                    </p>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>Enable or disable different types of notifications.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 rounded-lg border">
                                <div className="space-y-0.5">
                                    <Label htmlFor="in-app-notifications" className="font-medium">In-app Notifications</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Receive notifications within the application.
                                    </p>
                                </div>
                                <Switch
                                    id="in-app-notifications"
                                    checked={notifications.inApp}
                                    onCheckedChange={(checked) => setNotifications({ ...notifications, inApp: checked })}
                                />
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-lg border">
                                <div className="space-y-0.5">
                                    <Label htmlFor="email-notifications" className="font-medium">Email Notifications</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Receive notifications via email.
                                    </p>
                                </div>
                                <Switch
                                    id="email-notifications"
                                    checked={notifications.email}
                                    onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                                />
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-lg border">
                                <div className="space-y-0.5">
                                    <Label htmlFor="push-notifications" className="font-medium">Push Notifications</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Receive push notifications on your devices.
                                    </p>
                                </div>
                                <Switch
                                    id="push-notifications"
                                    checked={notifications.push}
                                    onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                                    disabled={typeof window !== 'undefined' && 'Notification' in window ? false : true}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Security Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <h2 className="text-lg font-semibold">Security</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage security settings and authentication.
                    </p>
                </div>
                <div className="md:col-span-2 space-y-6">
                    {/* MFA Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Multi-Factor Authentication
                            </CardTitle>
                            <CardDescription>Add an extra layer of security to your account.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-lg border">
                                <div className="space-y-0.5">
                                    <Label className="font-medium">Two-Factor Authentication (MFA)</Label>
                                    <p className="text-sm text-muted-foreground">
                                        {mfaEnabled ? "MFA is currently enabled on your account." : "Enable MFA to protect your account with an additional verification step."}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-sm font-medium ${mfaEnabled ? 'text-green-600' : 'text-muted-foreground'}`}>
                                        {mfaEnabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                    <Button
                                        variant={mfaEnabled ? "outline" : "default"}
                                        onClick={() => setMfaEnabled(!mfaEnabled)}
                                    >
                                        {mfaEnabled ? "Disable" : "Enable"}
                                    </Button>
                                </div>
                            </div>
                            {mfaEnabled && (
                                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                                    <p className="text-sm font-medium">MFA Methods</p>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Smartphone className="h-4 w-4" />
                                            Authenticator App
                                        </Button>
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Mail className="h-4 w-4" />
                                            Email Verification
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Password Policy Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Key className="h-5 w-5" />
                                Password Policy
                            </CardTitle>
                            <CardDescription>Configure password requirements and security rules.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4">
                                <div className="flex items-center justify-between p-3 rounded-lg border">
                                    <div>
                                        <Label className="font-medium">Minimum Length</Label>
                                        <p className="text-xs text-muted-foreground">Minimum number of characters</p>
                                    </div>
                                    <Input
                                        type="number"
                                        value={passwordPolicy.minLength}
                                        onChange={(e) => setPasswordPolicy({ ...passwordPolicy, minLength: parseInt(e.target.value) || 8 })}
                                        className="w-20"
                                        min="6"
                                        max="32"
                                    />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg border">
                                    <div>
                                        <Label className="font-medium">Require Uppercase</Label>
                                        <p className="text-xs text-muted-foreground">At least one uppercase letter</p>
                                    </div>
                                    <Switch
                                        checked={passwordPolicy.requireUppercase}
                                        onCheckedChange={(checked) => setPasswordPolicy({ ...passwordPolicy, requireUppercase: checked })}
                                    />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg border">
                                    <div>
                                        <Label className="font-medium">Require Lowercase</Label>
                                        <p className="text-xs text-muted-foreground">At least one lowercase letter</p>
                                    </div>
                                    <Switch
                                        checked={passwordPolicy.requireLowercase}
                                        onCheckedChange={(checked) => setPasswordPolicy({ ...passwordPolicy, requireLowercase: checked })}
                                    />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg border">
                                    <div>
                                        <Label className="font-medium">Require Numbers</Label>
                                        <p className="text-xs text-muted-foreground">At least one number</p>
                                    </div>
                                    <Switch
                                        checked={passwordPolicy.requireNumbers}
                                        onCheckedChange={(checked) => setPasswordPolicy({ ...passwordPolicy, requireNumbers: checked })}
                                    />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg border">
                                    <div>
                                        <Label className="font-medium">Require Special Characters</Label>
                                        <p className="text-xs text-muted-foreground">At least one special character (!@#$%^&*)</p>
                                    </div>
                                    <Switch
                                        checked={passwordPolicy.requireSpecialChars}
                                        onCheckedChange={(checked) => setPasswordPolicy({ ...passwordPolicy, requireSpecialChars: checked })}
                                    />
                                </div>
                            </div>
                            <Button variant="outline" className="w-full">
                                Change Password
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Device & Session Management Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Smartphone className="h-5 w-5" />
                                Active Devices & Sessions
                            </CardTitle>
                            <CardDescription>Manage devices and active sessions for your account.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3">
                                {devices.map((device) => (
                                    <div key={device.id} className="flex items-center justify-between p-4 rounded-lg border">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <p className="font-medium">{device.name}</p>
                                                {device.current && (
                                                    <Badge variant="default" className="text-xs">Current</Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">{device.location}</p>
                                            <p className="text-xs text-muted-foreground">Last active: {device.lastActive}</p>
                                        </div>
                                        {!device.current && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-destructive hover:text-destructive"
                                            >
                                                <LogOut className="h-4 w-4 mr-2" />
                                                Revoke
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full">
                                View All Sessions
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button onClick={handleSaveChanges} size="lg">Save Changes</Button>
            </div>
        </div>
    )
}
