import { Injectable, Inject } from '@nestjs/common'
import type { RsOfficeClient, AuthResult } from '@rumsan/user'
import { RS_OFFICE_CLIENT } from '../rsoffice/rsoffice.module'
import { CryptoService } from './crypto.service'

@Injectable()
export class AuthService {
  private readonly appId: string

  constructor(
    @Inject(RS_OFFICE_CLIENT) private readonly client: RsOfficeClient,
    private readonly crypto: CryptoService,
  ) {
    const appId = process.env.APP_ID
    if (!appId) throw new Error('APP_ID env var is required')
    this.appId = appId
  }

  /**
   * Authenticate a user via Google ID token using the three-step app auth flow:
   *
   * 1. GET  /auth/challenge?app_id=<APP_ID>   → short-lived challenge JWT
   * 2. Sign the challenge with the app's secp256k1 private key
   * 3. POST /auth/google (X-App-Id, id_token, challenge, app_signature) → user JWT
   *
   * The returned `token` is what the caller should store and present as
   * `Authorization: Bearer <token>` on subsequent requests.
   */
  async loginWithGoogle(idToken: string): Promise<AuthResult> {
    // Step 1: Obtain a short-lived challenge for this app environment
    const { challenge } = await this.client.auth.getChallenge({ appId: this.appId })

    // Step 2: Sign the challenge — proves this server controls the registered key
    const appSignature = this.crypto.signChallenge(challenge)

    // const challenge = 'eyJhbGciOiJFUzI1NksiLCJ0eXAiOiJjaGFsbGVuZ2UifQ.eyJhcHBfaWQiOiJibDI2anVoZTcybW5id3lwaWt1M2R4MmMiLCJkYXRlIjoiMjAyNi0wMi0yN1QxNTozOTo1NS40NjJaIiwibm9uY2UiOiJjOTQwNjg0MGE3M2Q0ODYzNzg5MDZhM2U4N2ZjMDU4NiIsImlhdCI6MTc3MjIwNjc5NSwiZXhwIjoxNzcyMjA3MDk1fQ.TM1PrjHQ3D3YvJkPVNsc5aB0U9SuC-xfsnrvvDbh1A8PQvvSO4nDEi_g87j44nlrQ7hqd4xoqSeJRTjWumNp_w'
    // const appSignature = '0x59cf7b9ef227d840830a064ece417648e8ea12e3e3512737c84a2f61c800e10e46eb0d4a4144880e1073dfecd35db8fd28e213cbec372c9a0297231f693baf9f0'
    // Step 3: Exchange Google ID token + signed challenge for a user JWT
    return this.client.auth.googleLogin(
      { id_token: idToken, challenge, app_signature: appSignature },
      { appId: this.appId },
    )
  }
}
