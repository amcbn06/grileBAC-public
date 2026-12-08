#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, t[101];

int nivel(int t[], int x)               // muchii de la x la radacina
{
    int k = 0;
    while (t[x] != 0)
    {
        x = t[x];
        k++;
    }
    return k;
}

int inaltime(int t[], int n)            // cel mai mare nivel
{
    int h = 0;
    for (int i = 1; i <= n; i++)
    {
        int k = nivel(t, i);
        if (k > h) h = k;
    }
    return h;
}

bool ascendent(int t[], int x, int y)   // x este ascendent al lui y (x != y)?
{
    while (t[y] != 0)
    {
        y = t[y];
        if (y == x) return true;
    }
    return false;
}

int main()
{
    int x, y;
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> t[i];
    fin >> x >> y;
    cout << "nivel: " << nivel(t, x) << "\n";
    cout << "inaltime: " << inaltime(t, n) << "\n";
    cout << "ascendent: " << (ascendent(t, x, y) ? "DA" : "NU") << "\n";
    return 0;
}
