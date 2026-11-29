class SymptomResponse {
  const SymptomResponse({
    required this.id,
    required this.eatingNormally,
    required this.cough,
    required this.discharge,
    required this.diarrhea,
    required this.weakness,
    required this.skinAbnormalities,
    required this.symptomStart,
    required this.notes,
  });

  final String id;
  final bool eatingNormally;
  final bool cough;
  final bool discharge;
  final bool diarrhea;
  final bool weakness;
  final bool skinAbnormalities;
  final String symptomStart;
  final String notes;
}
