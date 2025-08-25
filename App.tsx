import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Feather";

type TaskCardProps = {
  title?: string;
  labels?: string[];
  date?: string;
};

const labelColors: Record<string, string> = {
  High: "#F7A9A9",
  Medium: "#FFD580",
  Low: "#8FEBB2",
  "On Track": "#E1BBF7",
  Meeting: "#B6E1FF",
  "At Risk": "#44413E",
};

function Chip({ label }: { label: string }) {
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: labelColors[label] || "#EAEAEA" },
      ]}
    >
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

export default function TaskCard({
  title = "Test - 1",
  labels = ["High"],
  date = "24-08-2025",
}: TaskCardProps) {
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1 }}>
      <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.card} activeOpacity={0.8}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Icon name="more-horizontal" size={20} color="#868686" />
          </View>
          <View style={styles.chipRow}>
            {labels.map((label) => (
              <Chip key={label} label={label} />
            ))}
          </View>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Icon name="calendar" size={16} color="#A3A3A3" />
              <Text style={styles.metaText}>{date}</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Add tasks Icon */}
        <TouchableOpacity style={styles.fab}>
          <Icon name="plus" size={28} color="#232323" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    position: "relative",
    flex: 1,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#232323",
    flex: 1,
    marginRight: 8,
  },
  chipRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginRight: 6,
  },
  chipText: {
    fontSize: 13,
    color: "#474747",
    fontWeight: "500",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 18,
  },
  metaText: {
    fontSize: 13,
    color: "#868686",
    marginLeft: 5,
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#E1BBF7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#B498E0",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 3.84,
    elevation: 6,
  },
});
