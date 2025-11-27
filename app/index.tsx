import { ThemedBackground } from '@/components/ThemedBackground';
import { Note, useNotes } from '@/context/NotesContext';
import { Link, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';

export default function HomeScreen() {
    const { notes } = useNotes();
    const router = useRouter();

    const renderItem = ({ item, index }: { item: Note; index: number }) => (
        <Link href={`/note/${item.id}`} asChild>
            <TouchableOpacity activeOpacity={0.8}>
                <Animated.View
                    entering={FadeInDown.delay(index * 100).springify()}
                    layout={Layout.springify()}
                    style={styles.itemContainer}
                >
                    {item.imageUri ? (
                        <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
                    ) : (
                        <View style={[styles.thumbnail, styles.placeholder]} />
                    )}
                    <View style={styles.textContainer}>
                        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                        <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                    </View>
                </Animated.View>
            </TouchableOpacity>
        </Link>
    );

    return (
        <ThemedBackground style={styles.container}>
            <FlatList
                data={notes}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No hay notas aún. ¡Crea una!</Text>
                    </View>
                }
            />
            <Link href="/create" asChild>
                <TouchableOpacity style={styles.fab}>
                    <Text style={styles.fabText}>+</Text>
                </TouchableOpacity>
            </Link>
            <StatusBar style="light" />
        </ThemedBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        padding: 16,
    },
    itemContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0, 191, 166, 0.6)',
    },
    thumbnail: {
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: '#10333c',
    },
    placeholder: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    textContainer: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#e9f7f6',
        marginBottom: 4,
    },
    date: {
        fontSize: 12,
        color: '#a3c7c2',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: '#b7d1cd',
    },
    fab: {
        position: 'absolute',
        right: 24,
        bottom: 30,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#00bfa6',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    fabText: {
        fontSize: 32,
        color: '#0f2027',
        marginTop: -4,
        fontWeight: '800',
    },
});
