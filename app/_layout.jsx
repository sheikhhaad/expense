import { Stack, useRouter } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { TransactionProvider } from "../context/TransactionContext";
import { CategoryProvider } from "../context/CategoryContext";
import BackHeader from "../components/BackArrowHeader";

export default function RootLayout() {
  const router = useRouter();  
  return (
    <AuthProvider>
      <TransactionProvider>
        <CategoryProvider>

          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >

            <Stack.Screen name="login" />

            <Stack.Screen name="register" />

            <Stack.Screen name="forgot-pass" />


            {/* Custom Header inside screen */}
            <Stack.Screen
              name="forgot-pin"
              options={{
                headerShown: true,
                header: () => (
                  <BackHeader
                    title="Forgot PIN"
                    showBack={true}
                    onBackPress={() => router.back()}
                  />
                ),
              }}
            />


            <Stack.Screen
              name="addCustomcateogory"
              options={{
                headerShown: true,
                header: () => (
                  <BackHeader
                    title="Add Custom Category"
                    showBack={true}
                    onBackPress={() => router.back()}
                  />
                ),
              }}
            />


            <Stack.Screen
              name="accountDetail"
              options={{
                headerShown: true,
                header: () => (
                  <BackHeader
                    title="Account Details"
                    showBack={true}
                    onBackPress={() => router.back()}
                  />
                ),
              }}
            />


            <Stack.Screen
              name="termsAndConditions"
              options={{
                headerShown: true,
                header: () => (
                  <BackHeader
                    title="Terms & Conditions"
                    showBack={true}
                    onBackPress={() => router.back()}
                  />
                ),
              }}
            />


            <Stack.Screen name="(tabs)" />

          </Stack>

        </CategoryProvider>
      </TransactionProvider>
    </AuthProvider>
  );
}