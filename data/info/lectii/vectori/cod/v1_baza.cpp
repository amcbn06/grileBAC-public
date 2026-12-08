#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, v[101], x;

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> x;                           // 1 <= n <= 100

    int suma = 0, imin = 1, imax = 1, nr = 0;
    for (int i = 1; i <= n; i++)
    {
        suma += v[i];
        if (v[i] < v[imin]) imin = i;   // prima pozitie a minimului
        if (v[i] > v[imax]) imax = i;   // prima pozitie a maximului
        if (v[i] == x) nr++;
    }
    cout << "suma: " << suma << "\n";
    cout << "minim: " << v[imin] << " pe pozitia " << imin << "\n";
    cout << "maxim: " << v[imax] << " pe pozitia " << imax << "\n";
    cout << "aparitii: " << nr << "\n";

    bool sortat = true, simetric = true, distincte = true;
    for (int i = 1; i < n; i++)
        if (v[i] > v[i + 1]) sortat = false;            // crescator (nestrict)
    for (int i = 1; i <= n / 2; i++)
        if (v[i] != v[n + 1 - i]) simetric = false;
    for (int i = 1; i <= n; i++)
        for (int j = i + 1; j <= n; j++)
            if (v[i] == v[j]) distincte = false;
    cout << "sortat: " << (sortat ? "DA" : "NU") << "\n";
    cout << "simetric: " << (simetric ? "DA" : "NU") << "\n";
    cout << "distincte: " << (distincte ? "DA" : "NU") << "\n";
    return 0;
}
