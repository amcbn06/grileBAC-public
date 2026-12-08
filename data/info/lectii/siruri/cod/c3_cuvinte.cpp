#include <fstream>
#include <iostream>
#include <cstring>
using namespace std;

ifstream fin("siruri.in");
char s[256], copie[256], w[130][256];
int k;

int main()
{
    fin.getline(s, 256);
    strcpy(copie, s);                   // strtok modifica sirul primit
    char *p = strtok(copie, " ");
    while (p != NULL)
    {
        strcpy(w[k++], p);
        p = strtok(NULL, " ");
    }
    cout << "cuvinte: " << k << "\n";

    int imax = 0;                       // primul cel mai lung cuvant
    for (int i = 1; i < k; i++)
        if (strlen(w[i]) > strlen(w[imax])) imax = i;
    if (k > 0) cout << "cel mai lung: " << w[imax] << "\n";

    cout << "majuscule:";               // prima litera a fiecarui cuvant devine mare
    for (int i = 0; i < k; i++)
    {
        if (w[i][0] >= 'a' && w[i][0] <= 'z') w[i][0] = w[i][0] - 'a' + 'A';
        cout << " " << w[i];
    }
    cout << "\n";

    cout << "invers:";                  // cuvintele in ordine inversa
    for (int i = k - 1; i >= 0; i--) cout << " " << w[i];
    cout << "\n";
    return 0;
}
