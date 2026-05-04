import { View, Text, Button } from "react-native";
import { useState } from "react";

export default function App() {
  const [Like, setLike] = useState(0);
  const [Deslike, setDeslike] = useState(0);
  return (
    <View style={{ marginTop: 250, gap: 20, paddingHorizontal: 30 }}>
      <Text>👍 Like: {Like}</Text>
      <Text>👎 Deslike: {Deslike}</Text>

      <Button color="#8B0000" title="Like 👍" onPress={() => setLike(Like + 1)} />
      <Button color="#8B0000" title="Remover Like" onPress={() => setLike(Like - 1)} />

      <Button color="#8B0000" title="Deslike 👎" onPress={() => setDeslike(Deslike + 1)} />
      <Button color="#8B0000" title="Remover Deslike" onPress={() => setDeslike(Deslike - 1)} />
    </View>
  );
}
