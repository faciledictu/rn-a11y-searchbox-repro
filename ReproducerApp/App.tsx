import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

// On iOS `role="searchbox"` gets no accessibility trait, while
// `accessibilityRole="search"` gets Search Field. Each case has a control
// next to it that differs only in that prop.
//
// Inspect with Accessibility Inspector (the Traits of each element); the
// README lists the expected and actual traits. The labels avoid the word
// "search", so the trait can be told apart by ear with VoiceOver.

const box = { padding: 6, borderWidth: 1, borderColor: '#888' } as const;
const field = { ...box, minHeight: 36 } as const;

const roles = ['searchbox', 'button'] as const;

export default function App() {
  const [step, setStep] = useState(0);
  const role = roles[step % roles.length];

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 64, gap: 8 }}>
      <View accessible role="searchbox" accessibilityLabel="Find R1" style={box}>
        <Text>R1: View, role="searchbox"</Text>
      </View>
      <View
        accessible
        accessibilityRole="search"
        accessibilityLabel="Find R1c"
        style={box}
      >
        <Text>R1c: View, accessibilityRole="search"</Text>
      </View>

      <TextInput
        role="searchbox"
        accessibilityLabel="Find R2"
        placeholder='R2: TextInput, role="searchbox"'
        style={field}
      />
      <TextInput
        accessibilityRole="search"
        accessibilityLabel="Find R2c"
        placeholder='R2c: TextInput, accessibilityRole="search"'
        style={field}
      />
      <TextInput
        accessibilityLabel="Find R2n"
        placeholder="R2n: TextInput, no role"
        style={field}
      />

      <Text role="searchbox" accessibilityLabel="Find R3">
        R3: Text, role="searchbox"
      </Text>
      <Text accessibilityRole="search" accessibilityLabel="Find R3c">
        R3c: Text, accessibilityRole="search"
      </Text>

      <View accessible role={role} accessibilityLabel="Find U1" style={box}>
        <Text>
          U1: View, role="{role}" (change {step})
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Next U"
        onPress={() => setStep(s => s + 1)}
        style={box}
      >
        <Text>Next U: switch the role of U1</Text>
      </Pressable>
    </ScrollView>
  );
}
