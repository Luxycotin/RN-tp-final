import { ThemedBackground } from '@/components/ThemedBackground';
import { useNotes } from '@/context/NotesContext';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { notes, updateNote } = useNotes();
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [isCameraVisible, setIsCameraVisible] = useState(false);
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<CameraView>(null);

    useEffect(() => {
        const note = notes.find((n) => n.id === id);
        if (note) {
            setTitle(note.title);
            setDescription(note.description);
            setImageUri(note.imageUri);
        } else {
            Alert.alert('Error', 'Nota no encontrada');
            router.back();
        }
    }, [id, notes]);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <ThemedBackground style={styles.centered}>
                <Text style={styles.message}>Necesitamos permiso para usar la cámara</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.button}>
                    <Text style={styles.buttonText}>Dar Permiso</Text>
                </TouchableOpacity>
            </ThemedBackground>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePictureAsync();
                if (photo) {
                    setImageUri(photo.uri);
                    setIsCameraVisible(false);
                }
            } catch (error) {
                console.error('Failed to take picture:', error);
                Alert.alert('Error', 'No se pudo tomar la foto');
            }
        }
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Por favor ingresa un título');
            return;
        }
        if (!imageUri) {
            Alert.alert('Error', 'Por favor toma una foto');
            return;
        }

        try {
            await updateNote(id, {
                title,
                description,
                imageUri,
            });
            router.back();
        } catch (error) {
            console.error('Failed to update note:', error);
            Alert.alert('Error', 'No se pudo actualizar la nota');
        }
    };

    if (isCameraVisible) {
        return (
            <View style={styles.cameraContainer}>
                <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
                <View style={styles.cameraControls}>
                    <TouchableOpacity style={styles.cameraButton} onPress={() => setIsCameraVisible(false)}>
                        <Text style={styles.text}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                        <View style={styles.captureInner} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cameraButton} onPress={() => setFacing(current => (current === 'back' ? 'front' : 'back'))}>
                        <Text style={styles.text}>Voltear</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <ThemedBackground>
            <ScrollView contentContainerStyle={styles.container}>
                <TouchableOpacity style={styles.imageContainer} onPress={() => setIsCameraVisible(true)}>
                    {imageUri ? (
                        <Image source={{ uri: imageUri }} style={styles.image} />
                    ) : (
                        <View style={styles.placeholder}>
                            <Text style={styles.placeholderText}>Toca para tomar una foto</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <View style={styles.form}>
                    <Text style={styles.label}>Título</Text>
                    <TextInput
                        style={styles.input}
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Título de la nota"
                        placeholderTextColor="#aaa"
                    />

                    <Text style={styles.label}>Descripción</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Descripción de la nota"
                        placeholderTextColor="#aaa"
                        multiline
                        textAlignVertical="top"
                    />

                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ThemedBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        color: '#e9f7f6',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#00bfa6',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#0f2027',
        fontWeight: 'bold',
    },
    cameraContainer: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    cameraControls: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    cameraButton: {
        padding: 10,
    },
    captureButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
    imageContainer: {
        width: '100%',
        height: 250,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        borderColor: 'rgba(0, 191, 166, 0.5)',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: '#b7d1cd',
        fontSize: 16,
    },
    form: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#e9f7f6',
    },
    input: {
        borderWidth: 1,
        borderColor: 'rgba(0, 191, 166, 0.4)',
        borderRadius: 8,
        padding: 12,
        marginBottom: 20,
        fontSize: 16,
        backgroundColor: 'rgba(15, 32, 39, 0.5)',
        color: '#e9f7f6',
    },
    textArea: {
        height: 120,
    },
    saveButton: {
        backgroundColor: '#00bfa6',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    saveButtonText: {
        color: '#0f2027',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
