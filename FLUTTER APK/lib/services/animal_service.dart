abstract class AnimalService {
  Future<List<String>> getAnimals();
  Future<bool> registerAnimal({
    required String name,
    required String species,
    required String breed,
    required String age,
    required String sex,
    required String location,
    required String notes,
  });
}
