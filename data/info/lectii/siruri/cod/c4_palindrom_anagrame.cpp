#include <fstream>
#include <iostream>
#include <cstring>
#include <algorithm>
using namespace std;

ifstream fin("siruri.in");
char a[101], b[101], c[101];

int palindrom(char s[])
{
    int n = strlen(s);
    for (int i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) return 0;
    return 1;
}

void oglindit(char s[], char r[])       // r = s scris invers
{
    int n = strlen(s);
    for (int i = 0; i < n; i++) r[i] = s[n - 1 - i];
    r[n] = '\0';                        // terminatorul se pune explicit
}

int anagrame(char x[], char y[])
{
    char u[101], v[101];
    strcpy(u, x); strcpy(v, y);
    sort(u, u + strlen(u));             // doua cuvinte sunt anagrame <=> sortate sunt egale
    sort(v, v + strlen(v));
    return strcmp(u, v) == 0;
}

int main()
{
    fin >> a >> b;
    cout << "palindrom a: " << (palindrom(a) ? "DA" : "NU") << "\n";
    cout << "palindrom b: " << (palindrom(b) ? "DA" : "NU") << "\n";
    oglindit(a, c);
    cout << "oglindit a: " << c << "\n";
    cout << "anagrame: " << (anagrame(a, b) ? "DA" : "NU") << "\n";
    return 0;
}
