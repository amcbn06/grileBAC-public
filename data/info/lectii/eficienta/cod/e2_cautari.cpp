#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");
int n, v[2002];

int pasiBinar(int x)                    // numarul de comparari cu v[m] pana se termina cautarea
{
    int st = 1, dr = n, pasi = 0;
    while (st <= dr)
    {
        int m = (st + dr) / 2;
        pasi++;
        if (v[m] == x) return pasi;
        if (x < v[m]) dr = m - 1;
        else st = m + 1;
    }
    return pasi;
}

int pasiSecvential(int x)
{
    int pasi = 0;
    for (int i = 1; i <= n; i++)
    {
        pasi++;
        if (v[i] == x) return pasi;
    }
    return pasi;
}

int main()
{
    fin >> n;                           // 1 <= n <= 2000 (lent)
    for (int i = 1; i <= n; i++) v[i] = 2 * i;          // vector sortat: 2, 4, ..., 2n
    int maxB = 0, maxS = 0;
    for (int x = 1; x <= 2 * n + 1; x++)                // valori care exista si care nu exista
    {
        if (pasiBinar(x) > maxB) maxB = pasiBinar(x);
        if (pasiSecvential(x) > maxS) maxS = pasiSecvential(x);
    }
    cout << "secvential: " << maxS << "\n";
    cout << "binar: " << maxB << "\n";
    return 0;
}
