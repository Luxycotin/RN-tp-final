import { ThemedBackground } from '@/components/ThemedBackground';
import { Note, useNotes } from '@/context/NotesContext';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NoteDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { notes, deleteNote } = useNotes();
    const router = useRouter();
    const [note, setNote] = useState<Note | undefined>(undefined);

    useEffect(() => {
        const foundNote = notes.find((n) => n.id === id);
        if (foundNote) {
            setNote(foundNote);
        }
    }, [id, notes]);

    if (!note) {
        return (
            <ThemedBackground style={styles.centered}>
                <Text style={styles.text}>Nota no encontrada</Text>
            </ThemedBackground>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            'Eliminar Nota',
            '¿Estás seguro de que quieres eliminar esta nota?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteNote(note.id);
                        router.back();
                    },
                },
            ]
        );
    };

    return (
        <ThemedBackground>
            <ScrollView contentContainerStyle={styles.container}>
                {note.imageUri && (
                    <Image source={{ uri: note.imageUri }} style={styles.image} />
                )}

                <View style={styles.content}>
                    <Text style={styles.title}>{note.title}</Text>
                    <Text style={styles.date}>{new Date(note.date).toLocaleString()}</Text>
                    <Text style={styles.description}>{note.description}</Text>
                </View>

                <View style={styles.actions}>
                    <Link href={`/edit/${note.id}`} asChild>
                        <TouchableOpacity style={[styles.button, styles.editButton]}>
                            <Text style={styles.buttonText}>Editar</Text>
                        </TouchableOpacity>
                    </Link>
                    <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
                        <Text style={styles.buttonText}>Eliminar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ThemedBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 300,
        backgroundColor: '#0f2027',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#e9f7f6',
        marginBottom: 8,
    },
    date: {
        fontSize: 14,
        color: '#a3c7c2',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#d6ece7',
    },
    text: {
        color: 'white',
        fontSize: 16,
    },
    actions: {
        flexDirection: 'row',
        padding: 20,
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    button: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    editButton: {
        backgroundColor: '#00bfa6',
    },
    deleteButton: {
        backgroundColor: '#ff7b7b',
    },
    buttonText: {
        color: '#0f2027',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
