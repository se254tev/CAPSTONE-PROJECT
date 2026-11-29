import 'package:go_router/go_router.dart';
import 'package:mifugocare/features/animals/screens/animal_registration_screen.dart';
import 'package:mifugocare/features/authentication/screens/forgot_password_screen.dart';
import 'package:mifugocare/features/authentication/screens/login_screen.dart';
import 'package:mifugocare/features/authentication/screens/onboarding_screen.dart';
import 'package:mifugocare/features/authentication/screens/register_screen.dart';
import 'package:mifugocare/features/authentication/screens/splash_screen.dart';
import 'package:mifugocare/features/dashboard/screens/dashboard_screen.dart';
import 'package:mifugocare/features/health_information/screens/health_information_screen.dart';
import 'package:mifugocare/features/notifications/screens/notifications_screen.dart';
import 'package:mifugocare/features/profile/screens/profile_screen.dart';
import 'package:mifugocare/features/reports/screens/reports_screen.dart';
import 'package:mifugocare/features/screening/screens/screening_results_screen.dart';
import 'package:mifugocare/features/screening/screens/screening_screen.dart';
import 'package:mifugocare/features/veterinary/screens/veterinary_support_screen.dart';

class AppRouter {
  static final router = GoRouter(
    initialLocation: '/',
    routes: [
      GoRoute(
        path: '/',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/forgot-password',
        builder: (context, state) => const ForgotPasswordScreen(),
      ),
      GoRoute(
        path: '/dashboard',
        builder: (context, state) => const DashboardScreen(),
      ),
      GoRoute(
        path: '/animals/register',
        builder: (context, state) => const AnimalRegistrationScreen(),
      ),
      GoRoute(
        path: '/screening',
        builder: (context, state) => const ScreeningScreen(),
      ),
      GoRoute(
        path: '/screening/results',
        builder: (context, state) => const ScreeningResultsScreen(),
      ),
      GoRoute(
        path: '/reports',
        builder: (context, state) => const ReportsScreen(),
      ),
      GoRoute(
        path: '/veterinary',
        builder: (context, state) => const VeterinarySupportScreen(),
      ),
      GoRoute(
        path: '/health-info',
        builder: (context, state) => const HealthInformationScreen(),
      ),
      GoRoute(
        path: '/notifications',
        builder: (context, state) => const NotificationsScreen(),
      ),
      GoRoute(
        path: '/profile',
        builder: (context, state) => const ProfileScreen(),
      ),
    ],
  );
}
