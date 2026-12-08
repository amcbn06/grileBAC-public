#include <fstream>
#include <iostream>
#include <cstring>
using namespace std;

ifstream fin("siruri.in");
char s[256], t[512];

void sterge(char s[], int p)            // sterge caracterul de pe pozitia p
{
    char aux[512];
    strcpy(aux, s + p + 1);             // copie intermediara: sursa si destinatia se suprapun
    strcpy(s + p, aux);
}

void insereaza(char s[], int p, char c) // insereaza c inaintea pozitiei p
{
    char aux[512];
    strcpy(aux, s + p);                 // restul sirului, cu terminator
    s[p] = c;
    strcpy(s + p + 1, aux);
}

int main()
{
    fin >> s;                           // un cuvant din litere mici
    strcpy(t, s);

    int i = 0;                          // 1) stergerea tuturor vocalelor
    while (s[i] != '\0')
        if (strchr("aeiou", s[i]) != NULL)
            sterge(s, i);               // nu avansam: pe pozitia i a venit alt caracter
        else
            i++;
    cout << s << "\n";

    i = 0;                              // 2) dupa fiecare vocala, litera mare corespunzatoare
    while (t[i] != '\0')
    {
        if (strchr("aeiou", t[i]) != NULL)
        {
            insereaza(t, i + 1, t[i] - 'a' + 'A');
            i = i + 2;                  // sarim peste vocala si peste litera inserata
        }
        else
            i++;
    }
    cout << t << "\n";
    return 0;
}
