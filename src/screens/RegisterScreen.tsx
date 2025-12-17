import React, { useState } from 'react';
import { View, Text, Alert, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { AuthService } from '../services/auth';
import { useAuthStore } from '../store/authStore';

export const RegisterScreen = () => {
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const login = useAuthStore((state) => state.login);

    const handleRegister = async () => {
        if (!firstname || !lastname || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setIsLoading(true);
        try {
            const response = await AuthService.register({
                firstname: firstname.trim(),
                lastname: lastname.trim(),
                email: email.trim().toLowerCase(),
                password: password.trim(),
                role: 'ROLE_RESIDENT',
            });
            await login(response); // Auto login after register
        } catch (e: any) {
            Alert.alert('Registration Failed', e.message || 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <Text className="text-2xl font-bold text-center mb-8 text-gray-900">
                    Create Account
                </Text>

                <Input
                    label="First Name"
                    value={firstname}
                    onChangeText={setFirstname}
                />

                <Input
                    label="Last Name"
                    value={lastname}
                    onChangeText={setLastname}
                />

                <Input
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Input
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Input
                    label="Confirm Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />

                <View className="mt-6">
                    <Button
                        title="Create Account"
                        onPress={handleRegister}
                        isLoading={isLoading}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
