abstract class ScreeningService {
  Future<Map<String, dynamic>> submitScreening({
    required String animalSpecies,
    required String additionalDetails,
    required List<String> selectedSymptoms,
    required String imagePath,
  });
}
