import { View, Text, Platform, ScrollView, KeyboardAvoidingView, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { useRouter } from 'expo-router'
import { styles } from '@/assets/styles/AuthScreen.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors } from '../../../constants/Colors'
import {SvgXml} from 'react-native-svg'

type Mode = "login" | "register"

export default function AuthScreen() {
  const [mode, setMode] = React.useState<Mode>("login")
  const [name, setName] = React.useState("")
  const [handle, setHandle] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [verificationCode, setVerificationCode] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [verifying, setVerifying] = React.useState(false)

  const router = useRouter()

  const svgMarkup = `<svg width="63" height="70" viewBox="0 0 63 70" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M33.817 52.382c0-15.988 12.96-28.948 28.948-28.948v17.585c0 15.987-12.96 28.948-28.948 28.948zm-4.869 0c0-15.988-12.96-28.948-28.948-28.948v17.585c0 15.987 12.96 28.948 28.948 28.948z" fill="#fff"/>
  <g clip-path="url(#a)">
    <path d="M31.487 0c0 8.764 7.049 15.881 15.786 15.992l.207.001-.207.001c-8.737.11-15.786 7.228-15.786 15.992 0-8.833-7.16-15.993-15.993-15.993 8.833 0 15.993-7.16 15.993-15.993" fill="#fff"/>
  </g>
  <defs>
    <clipPath id="a">
      <path fill="#fff" d="M15.494 0H47.48v31.986H15.494z"/>
    </clipPath>
  </defs>
</svg>`

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.kav} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* Logo */}
          <view style={styles.logoRow}>
            <LinearGradient colors={[Colors.primaryDeep, Colors.primary, Colors.primaryContainer]} style={styles.logoBox}>
              <SvgXml xml={svgMarkup} width="50%" height="50%" />
            </LinearGradient>
            <Text style={styles.appName}>SoloChat</Text>
          </view>

          {/* HEro Text */ }
          <Text style={styles.heading}>{mode === "login" ? "Welcome Back!" : "Create Account"}</Text>
          <Text style={styles.subheading}>{mode === "login" ? "Sign in to continue chatting" : "Fill in your details to get started"}</Text>

          {/* Form */ }
          <view style={styles.form}>
            {mode === "register" && (
              <>
              <view style={styles.field}>
                <Text style={styles.fieldLabel}>Full Name</Text>
                <TextInput 
                placeholder="Enter Your Name" 
                value={name} onChangeText={setName} 
                style={styles.input} 
                placeholderTextColor={Colors.outlineVariant}
                autoCapitalize='words' />
              </view>
              <view style={styles.field}>
                <Text style={styles.fieldLabel}>Username Handle</Text> 
                <view style={styles.handleRow}>
                  <Text style={styles.atSign}>@</Text>
                  <TextInput
                  style={[styles.input, styles.handleInput]} 
                  value={handle}
                  onChangeText={(v)=>setHandle(v.toLowerCase().replace(/\s/g, ""))}
                  placeholder='Username'/>
                </view>
              </view>
              </>
            )}

          </view>

          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}