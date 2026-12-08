#include <fstream>
#include <iostream>
#include <cstring>
using namespace std;

ifstream fin("siruri.in");
char s[256];

int main()
{
    int k;
    fin.getline(s, 256);
    fin >> k;
    int n = strlen(s);

    long long suma = 0, nr = 0;         // suma numerelor din text (secvente maximale de cifre)
    int sc = 0;                         // suma cifrelor
    for (int i = 0; i < n; i++)
    {
        if (s[i] >= '0' && s[i] <= '9')
        {
            nr = nr * 10 + (s[i] - '0');
            sc += s[i] - '0';
        }
        else
        {
            suma += nr;                 // s-a terminat un numar (sau nr era 0)
            nr = 0;
        }
    }
    suma += nr;                         // numarul de la sfarsitul textului
    cout << "suma numerelor: " << suma << "\n";
    cout << "suma cifrelor: " << sc << "\n";

    for (int i = 0; i < n; i++)         // cifrul lui Cezar pe litere mici si mari
    {
        if (s[i] >= 'a' && s[i] <= 'z') s[i] = (s[i] - 'a' + k) % 26 + 'a';
        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] = (s[i] - 'A' + k) % 26 + 'A';
    }
    cout << s << "\n";
    return 0;
}
