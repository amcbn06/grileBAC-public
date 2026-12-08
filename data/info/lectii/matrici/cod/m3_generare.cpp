#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, m, a[21][21];

void afisare(int l, int c)
{
    for (int i = 1; i <= l; i++)
    {
        for (int j = 1; j <= c; j++) cout << a[i][j] << " ";
        cout << "\n";
    }
}

int main()
{
    fin >> n >> m;                      // 1 <= n, m <= 8

    cout << "pe linii:\n";              // 1, 2, ..., n*m pe linii
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            a[i][j] = (i - 1) * m + j;
    afisare(n, m);

    cout << "sarpe:\n";                 // liniile pare se parcurg de la dreapta la stanga
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            if (i % 2 == 1) a[i][j] = (i - 1) * m + j;
            else a[i][j] = i * m - j + 1;
    afisare(n, m);

    cout << "diagonale:\n";             // valoarea depinde doar de |i - j|
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            a[i][j] = (i > j) ? i - j : j - i;
    afisare(n, m);

    cout << "pascal:\n";                // C(i,j) = C(i-1,j-1) + C(i-1,j)
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) a[i][j] = 0;
    for (int i = 1; i <= n; i++)
    {
        a[i][1] = 1;
        for (int j = 2; j <= i; j++) a[i][j] = a[i - 1][j - 1] + a[i - 1][j];
    }
    afisare(n, n);
    return 0;
}
