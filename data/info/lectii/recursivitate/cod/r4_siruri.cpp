#include <fstream>
#include <iostream>
#include <cstring>
using namespace std;

ifstream fin("rec.in");
char s[101];

int lung(char s[], int i)               // lungimea fara strlen: pozitia terminatorului
{
    if (s[i] == '\0') return i;
    return lung(s, i + 1);
}

int palindrom(char s[], int i, int j)   // compara capetele, apoi interiorul
{
    if (i >= j) return 1;
    if (s[i] != s[j]) return 0;
    return palindrom(s, i + 1, j - 1);
}

void afisInvers(char s[], int i)        // afiseaza caracterele de la sfarsit spre inceput
{
    if (s[i] != '\0')
    {
        afisInvers(s, i + 1);
        cout << s[i];
    }
}

int vocale(char s[], int i)
{
    if (s[i] == '\0') return 0;
    int rest = vocale(s, i + 1);
    if (strchr("aeiou", s[i]) != NULL) return rest + 1;
    return rest;
}

int main()
{
    fin >> s;                           // litere mici
    int n = lung(s, 0);
    cout << "lungime: " << n << "\n";
    cout << "palindrom: " << (palindrom(s, 0, n - 1) ? "DA" : "NU") << "\n";
    cout << "invers: ";
    afisInvers(s, 0);
    cout << "\nvocale: " << vocale(s, 0) << "\n";
    return 0;
}
