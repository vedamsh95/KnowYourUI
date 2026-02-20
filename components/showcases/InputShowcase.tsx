import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoInput, NeoButton, NeoCard, NeoSelect, NeoCheckbox, NeoSwitch } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';
import { User, Mail, Lock, Search, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { ElasticInput } from '../physics/ElasticInput';
import { PhysicsTweaker } from '../physics/PhysicsTweaker';

interface InputShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const InputShowcase: React.FC<InputShowcaseProps> = ({ config }) => {
    // Physics State
    const [glowIntensity, setGlowIntensity] = useState(0.5);
    const [elasticity, setElasticity] = useState(0.1);
    const [shakeStrength, setShakeStrength] = useState(5);
    const [spotlightSize, setSpotlightSize] = useState(200);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user',
        notifications: true,
        terms: false
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.username) newErrors.username = 'Username is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
        if (!formData.terms) newErrors.terms = 'You must accept the terms';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSuccess(false);

        if (validate()) {
            // Simulate API call
            setTimeout(() => {
                setIsSubmitting(false);
                setSuccess(true);
            }, 1500);
        } else {
            setIsSubmitting(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    };

    return (
        <MatrixLayout
            title="Interactive Input System"
            description="Intelligent form fields with built-in validation, states, and accessibility."
            variant="grid"
            className="grid-cols-1 lg:grid-cols-2"
        >
            {/* Left Column: The Form */}
            <NeoCard config={config} className="p-8 space-y-8" variant="surface">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">Create Account</h3>
                    <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Secure Form</div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <NeoInput
                            config={config}
                            label="Username"
                            placeholder="johndoe"
                            iconLeft={<User size={18} />}
                            value={formData.username}
                            onChange={(val) => handleChange('username', val)}
                            error={!!errors.username}
                            helperText={errors.username}
                            status={!errors.username && formData.username ? 'success' : 'default'}
                        />
                        <NeoInput
                            config={config}
                            label="Email Address"
                            placeholder="john@example.com"
                            type="email"
                            iconLeft={<Mail size={18} />}
                            value={formData.email}
                            onChange={(val) => handleChange('email', val)}
                            error={!!errors.email}
                            helperText={errors.email}
                        />
                    </div>

                    <NeoInput
                        config={config}
                        label="Password"
                        placeholder="••••••••"
                        type="password"
                        iconLeft={<Lock size={18} />}
                        value={formData.password}
                        onChange={(val) => handleChange('password', val)}
                        error={!!errors.password}
                        helperText={errors.password || "Must be at least 8 characters with 1 special char."}
                    />

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                            <NeoSwitch
                                config={config}
                                checked={formData.notifications}
                                onChange={(c) => handleChange('notifications', c)}
                            />
                            <div className="text-sm text-white">
                                <div className="font-bold">Notifications</div>
                                <div className="text-white/50 text-xs">Receive updates via email</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="pt-0.5">
                            <NeoCheckbox
                                config={config}
                                checked={formData.terms}
                                onChange={(c) => handleChange('terms', c)}
                            />
                        </div>
                        <div className="text-sm leading-relaxed text-white/70">
                            I agree to the <span className="text-blue-400 font-bold cursor-pointer hover:underline">Terms of Service</span> and <span className="text-blue-400 font-bold cursor-pointer hover:underline">Privacy Policy</span>.
                            {errors.terms && <div className="text-red-400 font-bold mt-1 text-xs">{errors.terms}</div>}
                        </div>
                    </div>

                    <div className="pt-4">
                        <NeoButton
                            config={config}
                            variant="primary"
                            size="l"
                            className="w-full"
                            loading={isSubmitting}
                            onClick={() => handleSubmit}
                        >
                            {success ? 'Account Created!' : 'Create Account'}
                        </NeoButton>
                    </div>

                    {success && (
                        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                            <CheckCircle2 size={20} />
                            <span className="font-bold">Successfully registered! Redirecting...</span>
                        </div>
                    )}
                </form>
            </NeoCard>

            {/* Right Column: Features / Variants */}
            <div className="space-y-6">
                {/* Search Variant */}
                <NeoCard config={config} className="p-6 space-y-4" variant="glass">
                    <h4 className="text-lg font-bold text-white mb-2">Search Input</h4>
                    <NeoInput
                        config={config}
                        placeholder="Search components..."
                        type="search"
                        iconLeft={<Search size={18} />}
                    />
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 rounded bg-white/10 text-xs text-white/50">⌘K to search</span>
                        <span className="px-2 py-1 rounded bg-white/10 text-xs text-white/50">Filters supported</span>
                    </div>
                </NeoCard>

                {/* States Showcase */}
                <NeoCard config={config} className="p-6 space-y-4" variant="outline">
                    <h4 className="text-lg font-bold text-white mb-4">Input States</h4>
                    <div className="grid grid-cols-1 gap-4">
                        <InspectableItem component="NeoInput" componentProps={{ placeholder: 'Disabled Input', disabled: true }} config={config} label="Disabled Input">
                            <NeoInput
                                config={config}
                                placeholder="Disabled Input"
                                disabled
                                value="Disabled Content"
                            />
                        </InspectableItem>
                        <InspectableItem component="NeoInput" componentProps={{ placeholder: 'Read Only Input', readOnly: true }} config={config} label="Read Only Input">
                            <NeoInput
                                config={config}
                                placeholder="Read Only Input"
                                readOnly
                                value="Read Only Content"
                            />
                        </InspectableItem>
                        <InspectableItem component="NeoInput" componentProps={{ placeholder: 'With Error', status: 'error', helperText: 'Invalid input detected' }} config={config} label="Error Input">
                            <NeoInput
                                config={config}
                                placeholder="With Error"
                                helperText="Invalid input detected"
                                value="Wrong Value"
                                status="error"
                            />
                        </InspectableItem>
                        <InspectableItem component="NeoInput" componentProps={{ placeholder: 'Success State', status: 'success' }} config={config} label="Success Input">
                            <NeoInput
                                config={config}
                                placeholder="Success State"
                                status="success"
                                value="Valid Entry"
                                iconRight={<CheckCircle2 size={18} className="text-green-500" />}
                            />
                        </InspectableItem>
                    </div>
                </NeoCard>
            </div>



            {/* Physics Lab */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                {/* ... content ... */}
            </div>
        </MatrixLayout >
    );
};
