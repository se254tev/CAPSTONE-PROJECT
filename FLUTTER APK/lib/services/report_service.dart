abstract class ReportService {
  Future<List<String>> getReports();
  Future<bool> saveReport({
    required String referenceNumber,
    required String species,
    required String summary,
  });
}
