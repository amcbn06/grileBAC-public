#include <fstream>
#include <iostream>
#include <cstring>
using namespace std;

ifstream fin("siruri.in");
char s[256], p[256], copie[256], mn[256], mx[256];

int main()
{
    fin.getline(s, 256);
    fin.getline(p, 256);

    int cnt = 0;
    cout << "pozitii:";
    char *q = strstr(s, p);             // prima aparitie (sau NULL)
    while (q != NULL)
    {
        cnt++;
        cout << " " << q - s;           // pozitia (de la 0) in sirul s
        q = strstr(q + 1, p);           // continuam cu un caracter mai la dreapta: aparitiile se pot suprapune
    }
    cout << "\naparitii: " << cnt << "\n";

    strcpy(copie, s);                   // cuvintele in ordine lexicografica
    char *w = strtok(copie, " ");
    if (w != NULL)
    {
        strcpy(mn, w); strcpy(mx, w);
        while (w != NULL)
        {
            if (strcmp(w, mn) < 0) strcpy(mn, w);
            if (strcmp(w, mx) > 0) strcpy(mx, w);
            w = strtok(NULL, " ");
        }
        cout << "minim: " << mn << "\nmaxim: " << mx << "\n";
    }
    return 0;
}
