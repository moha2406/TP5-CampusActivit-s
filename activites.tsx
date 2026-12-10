
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { activites } from "../../data/activites";
import CarteActivite from "../../components/CarteActivite";

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams();

  const categorieParam = Array.isArray(categorie)
    ? categorie[0]
    : categorie;

  const disponiblesParam = Array.isArray(disponibles)
    ? disponibles[0]
    : disponibles;

  const activitesFiltrees = activites.filter((activite) => {
    const categorieValide =
      !categorieParam ||
      activite.categorie.toLowerCase() === categorieParam.toLowerCase();

    const disponibleValide =
      disponiblesParam !== "1" || activite.placesRestantes > 0;

    return categorieValide && disponibleValide;
  });

  const titre = categorieParam
    ? "Ateliers disponibles"
    : "Toutes les activités";

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{titre}</Text>

      <Text style={styles.subtitle}>
        {activitesFiltrees.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité trouvée.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#F3F6FC",
  },
  titre: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 18,
  },
  list: {
    paddingBottom: 20,
  },
  empty: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 40,
    fontSize: 16,
  },
});
