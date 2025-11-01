; encrypted_payload bytes
encrypted_payload:
    ; Payload bytes will be inserted here

section .text
global _start
_start:
  lea rsi,[rel encrypted_payload]
  jmp rsi