import { StyleProp, TextStyle, ViewStyle } from "react-native";

export interface CBtnProps {
  btnStyles?: StyleProp<ViewStyle>;
  txtStyles?: StyleProp<TextStyle>;
  onPress: () => void;
  name: string;
}
