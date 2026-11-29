abstract class AuthenticationService {
  Future<bool> signIn({required String email, required String password});
  Future<bool> register({
    required String fullName,
    required String phoneNumber,
    required String email,
    required String password,
    required String county,
    required String subCounty,
    required String ward,
    required String village,
  });
  Future<void> resetPassword(String email);
}
