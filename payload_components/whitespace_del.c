#include <stdio.h>
#include <string.h>

void del_whitespace(char *str) {
    char *p = str;
    while (*str) {
        if (*str != ' ' && *str != '\t' && *str != '\n') {
            *p++ = *str;
        }
        str++;
    }
    *p = '\0';
}

int main() {
    char text[] = "lld.46otpyrcbil+l";
    printf("%s\n", text);
    return 0;
}