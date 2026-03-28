import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { api } from "./constants";

const Index = () => {
  const [message, setMessage] = useState("");
  useEffect(() => {
    // fetch(`${BASE_URL}/hello`)
    //   .then((response) => response.text())
    //   .then((data) => setMessage(data))
    //   .catch((error) => console.log("Error while fetching", error));
    api.get("/hello").then((data) => setMessage(data.data));
  }, []);
  return (
    <View>
      <Text>{message}</Text>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({});
