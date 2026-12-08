#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, t[101], fii[101];

int main()
{
    int radacina = 0;
    fin >> n;
    for (int i = 1; i <= n; i++)
    {
        fin >> t[i];                    // tatal lui i (0 la radacina)
        if (t[i] == 0) radacina = i;
        else fii[t[i]]++;               // t[i] mai are un fiu
    }
    cout << "radacina: " << radacina << "\n";

    cout << "frunze:";
    for (int i = 1; i <= n; i++)
        if (fii[i] == 0) cout << " " << i;
    cout << "\n";

    int gmax = -1, nod = 0;             // grad = fii (+1 daca nu e radacina)
    for (int i = 1; i <= n; i++)
    {
        int grad = fii[i];
        if (t[i] != 0) grad++;
        if (grad > gmax) { gmax = grad; nod = i; }
    }
    cout << "grad maxim: " << gmax << " (nodul " << nod << ")\n";

    int inaltime = 0;                   // nivel = pasi pana la radacina
    for (int i = 1; i <= n; i++)
    {
        int nivel = 0, x = i;
        while (t[x] != 0)
        {
            x = t[x];
            nivel++;
        }
        if (nivel > inaltime) inaltime = nivel;
    }
    cout << "inaltime: " << inaltime << "\n";
    return 0;
}
