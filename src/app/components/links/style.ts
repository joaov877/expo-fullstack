import { colors } from "@/app/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: colors.gray[100],
    borderRadius: 8,
    marginBottom: 8,
  },
  onDetails: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontWeight: "bold",
    color: colors.gray[900],
    fontSize: 16,
    marginBottom: 2,
  },
  url: {
    color: colors.gray[500],
    fontSize: 14,
  },
});