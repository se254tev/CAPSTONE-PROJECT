import 'package:flutter/material.dart';
import 'package:mifugocare/app/router.dart';
import 'package:mifugocare/theme/app_theme.dart';

class MifugoCareApp extends StatelessWidget {
  const MifugoCareApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'MifugoCare',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      routerConfig: AppRouter.router,
    );
  }
}
