#include <fstream>
#include <iostream>
#include <algorithm>
using namespace std;

ifstream fin("rec.in");
int n, v[101], x;

int suma(int i)                         // suma v[i..n]
{
    if (i > n) return 0;
    return v[i] + suma(i + 1);
}

int maxim(int i)                        // maximul din v[i..n]
{
    if (i == n) return v[i];
    int m = maxim(i + 1);
    if (v[i] > m) return v[i];
    return m;
}

int aparitii(int i)                     // de cate ori apare x in v[i..n]
{
    if (i > n) return 0;
    if (v[i] == x) return 1 + aparitii(i + 1);
    return aparitii(i + 1);
}

int cautare(int st, int dr)             // cautare binara in vectorul sortat; 1 daca x exista
{
    if (st > dr) return 0;
    int m = (st + dr) / 2;
    if (v[m] == x) return 1;
    if (x < v[m]) return cautare(st, m - 1);
    return cautare(m + 1, dr);
}

void inverseaza(int st, int dr)         // schimba v[st] cu v[dr], apoi interiorul
{
    if (st < dr)
    {
        swap(v[st], v[dr]);
        inverseaza(st + 1, dr - 1);
    }
}

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> x;
    cout << "suma: " << suma(1) << "\n";
    cout << "maxim: " << maxim(1) << "\n";
    cout << "aparitii: " << aparitii(1) << "\n";
    inverseaza(1, n);
    cout << "inversat:";
    for (int i = 1; i <= n; i++) cout << " " << v[i];
    cout << "\n";
    sort(v + 1, v + n + 1);             // cautarea binara cere vector sortat
    cout << "gasit: " << (cautare(1, n) ? "DA" : "NU") << "\n";
    return 0;
}
