import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
// importa componentes e hooks relacionados à câmera do Expo
import { useState, useRef } from "react";
// importa hooks do React
import { Button, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
// importa componentes do React Native para criar a interface do usuário
import { Entypo } from "@expo/vector-icons";
// importa ícones do pacote Entypo
import * as Sharing from "expo-sharing";
// importa o módulo de compartilhamento do Expo

export default function App() {
  const [modo, setModo] = useState<CameraType>("back");
  // Define o estado inicial da câmera como traseira
  const [permission, requestPermission] = useCameraPermissions();
  // Hook para gerenciar permissões da câmera
  const cameraRef = useRef<CameraView>(null);
  // Referência para a câmera, usada para capturar fotos
  const [foto, setFoto] = useState<string | null>(null);
  // Estado para armazenar a URI da foto capturada

  if (!permission) {
    // As permissões ainda estão sendo solicitadas
    return <View />;
    // Retorna uma view vazia enquanto aguarda a resposta
  }

  if (!permission.granted) {
    // As permissões da câmera ainda não foram concedidas
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Você precisa permitir o acesso à câmera para usar este aplicativo.
        </Text>
        <Button onPress={requestPermission} title="Permitir Câmera" />
      </View>
    );
  }

  function trocarCamera() {
    // Altera entre a câmera traseira e frontal
    setModo((current) => (current === "back" ? "front" : "back"));
  }

  async function compartilharFoto() {
    if (!foto) {
      alert("Tire uma foto antes de compartilhar.");
      return;
    }
    if (!(await Sharing.isAvailableAsync())) {
      alert("Compartilhamento não está disponível neste dispositivo.");
      return;
    }
    await Sharing.shareAsync(foto);
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={modo} ref={cameraRef}>
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.button} onPress={trocarCamera}>
            <Entypo name="cw" size={24} color="white" />
            <Text style={styles.text}>Trocar Câmera</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={async () => {
              if (cameraRef.current) {
                let photo = await cameraRef.current.takePictureAsync();
                console.log("foto", photo);
                setFoto(photo.uri);
              }
            }}
          >
            <Entypo name="camera" size={24} color="white" />
            <Text style={styles.text}>Tirar Foto</Text>
          </TouchableOpacity>
        </View>
      </CameraView>

      {foto && (
        <View style={styles.previewContainer}>
          <Image source={{ uri: foto }} style={styles.fotoView} />
          <TouchableOpacity style={styles.shareButton} onPress={compartilharFoto}>
            <Entypo name="share" size={24} color="white" />
            <Text style={styles.text}>Compartilhar Foto</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  camera: {
    flex: 1,
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: 'transparent',
    marginTop: 5,
    position: "absolute",
    bottom: 50,
    width: "100%",
  },
  button: {
    alignItems: "center",
    flexDirection: "row",
    padding: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginLeft: 5,
  },
  previewContainer: {
    flexDirection:'row',
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  fotoView: {
    width: 200,
    height: 200,
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#db5287ff",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  shareText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginLeft: 5,
  },
});