import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';

interface ThemedBackgroundProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function ThemedBackground({ children, style }: ThemedBackgroundProps) {
    return (
        <LinearGradient
            colors={['#0f2027', '#203a43', '#2c5364']}
            style={[styles.container, style]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
