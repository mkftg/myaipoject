# Add project specific ProGuard rules here.
# By default, the flags in this file are applied to all build types.

# Proguard rules for Hilt
-dontwarn dagger.hilt.internal.processedrootsentinel.codegen.**
-keep class dagger.hilt.internal.processedrootsentinel.codegen.** { *; }
