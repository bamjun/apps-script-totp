# TOTP for Apps Script

Google Apps Script에서 RFC 6238 규격의 TOTP(시간 기반 일회용 비밀번호)를 생성하는 간단한 라이브러리입니다.
Google Authenticator, Authy 등과 호환되는 6자리 코드를 생성합니다.

This is a simple Google Apps Script library that generates RFC 6238 TOTP (Time-based One-Time Password) codes.
It produces 6-digit codes compatible with Google Authenticator, Authy, and similar apps.

## Features

- RFC 6238 (HMAC-SHA1) 기반 6자리 TOTP 생성
- 기본 30초 타임 스텝
- Base32 시크릿 키 지원
- 6-digit TOTP using RFC 6238 (HMAC-SHA1)
- Default 30-second time step
- Base32 secret support

## Install (Library)

Apps Script 편집기에서 아래 순서로 라이브러리를 추가합니다.

1. **Libraries**에서 **Add a library** 클릭
2. 다음 ID를 입력

```
1zFQeCXZ_GdfoSyO4XvChIe-TliGyVwBzETNX5uSr5cVfmHpgZufTm5Ar
```

3. **Identifier**를 `TOTP`로 지정 (예시 코드에서 사용)

In the Apps Script editor, add the library as follows:

1. Click **Add a library** under **Libraries**
2. Paste the following ID

```
1zFQeCXZ_GdfoSyO4XvChIe-TliGyVwBzETNX5uSr5cVfmHpgZufTm5Ar
```

3. Set the **Identifier** to `TOTP` (used in examples)

## Install (Copy & Paste)

라이브러리 대신 직접 사용하려면 `Code.js` 내용을 프로젝트에 복사하면 됩니다.

If you prefer not to use a library, copy `Code.js` into your project.

## Quickstart

```javascript
function a_test() {
  // Base32 시크릿 키를 입력하세요 (예: "JBSWY3DPEHPK3PXP")
  // Enter your Base32 secret (e.g. "JBSWY3DPEHPK3PXP")
  Logger.info(TOTP.generateTOTP("SOME-TOTP-KEY"));
}
```

## API

### generateTOTP(secret)

- `secret` : Base32 인코딩된 시크릿 키 문자열
- 반환값 : 6자리 TOTP 문자열
- 동작 : 현재 시간을 기준으로 30초 단위의 TOTP를 생성
- `secret`: Base32-encoded secret key string
- Returns: 6-digit TOTP string
- Behavior: Generates a TOTP based on the current time with a 30-second step

```javascript
var code = TOTP.generateTOTP("JBSWY3DPEHPK3PXP");
Logger.info(code);
```

## Notes

- 시크릿 키는 Base32 형식이어야 합니다. 공백이나 하이픈이 있다면 제거하세요.
- 서버 시간이 정확해야 합니다. 시간이 어긋나면 코드가 맞지 않을 수 있습니다.
- 라이브러리 함수는 오류가 발생하면 `Error("Invalid base32 character")`를 던집니다.
- The secret must be Base32. Remove spaces or hyphens if present.
- Server time must be correct; drift will cause invalid codes.
- The library throws `Error("Invalid base32 character")` on invalid input.

## Security Tips

- 시크릿 키를 코드에 하드코딩하지 않는 것을 권장합니다.
- `PropertiesService`를 사용해 안전하게 보관하세요.
- Avoid hard-coding secrets in your code.
- Store secrets securely using `PropertiesService`.

```javascript
function storeSecret() {
  PropertiesService.getScriptProperties().setProperty("TOTP_SECRET", "JBSWY3DPEHPK3PXP");
}

function readSecret() {
  var secret = PropertiesService.getScriptProperties().getProperty("TOTP_SECRET");
  Logger.info(TOTP.generateTOTP(secret));
}
```
