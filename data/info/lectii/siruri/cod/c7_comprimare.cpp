#include <fstream>
#include <iostream>
#include <cstring>
#include <cstdio>
using namespace std;

ifstream fin("siruri.in");
char s[256], rez[600];
int fr[26];

int main()
{
    fin >> s;                           // litere mici
    int n = strlen(s);
    for (int i = 0; i < n; i++) fr[s[i] - 'a']++;

    int i = 0;                          // comprimare: aaabbc -> a3b2c1 (grupuri de litere egale)
    while (i < n)
    {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        char numar[12];
        sprintf(numar, "%d", j - i);    // numarul de aparitii scris ca text
        int L = strlen(rez);
        rez[L] = s[i];
        rez[L + 1] = '\0';
        strcat(rez, numar);
        i = j;
    }
    cout << rez << "\n";

    int imax = 0;                       // litera cu frecventa maxima (prima in ordine alfabetica)
    for (int c = 1; c < 26; c++)
        if (fr[c] > fr[imax]) imax = c;
    cout << (char)('a' + imax) << " " << fr[imax] << "\n";
    return 0;
}
