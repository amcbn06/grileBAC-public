#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, m, p, q, a[21][21], b[21][21];

void afisare(const char *text, int l, int c)
{
    cout << text << "\n";
    for (int i = 1; i <= l; i++)
    {
        for (int j = 1; j <= c; j++) cout << b[i][j] << " ";
        cout << "\n";
    }
}

int main()
{
    fin >> n >> m;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            fin >> a[i][j];
    fin >> p >> q;                      // doua linii de interschimbat

    for (int i = 1; i <= n; i++)        // transpusa: m x n
        for (int j = 1; j <= m; j++)
            b[j][i] = a[i][j];
    afisare("transpusa:", m, n);

    for (int i = 1; i <= n; i++)        // rotire cu 90 de grade in sensul acelor de ceasornic: m x n
        for (int j = 1; j <= m; j++)
            b[j][n + 1 - i] = a[i][j];
    afisare("rotire:", m, n);

    for (int i = 1; i <= n; i++)        // oglindire: fiecare linie scrisa invers
        for (int j = 1; j <= m; j++)
            b[i][j] = a[i][m + 1 - j];
    afisare("oglindire:", n, m);

    for (int i = 1; i <= n; i++)        // interschimbarea liniilor p si q
        for (int j = 1; j <= m; j++)
            b[i][j] = a[i][j];
    for (int j = 1; j <= m; j++)
    {
        int t = b[p][j];
        b[p][j] = b[q][j];
        b[q][j] = t;
    }
    afisare("schimb linii:", n, m);
    return 0;
}
