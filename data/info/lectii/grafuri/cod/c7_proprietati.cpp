#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], b[101][101];

bool complet(int n, int a[101][101])    // oricare doua varfuri distincte adiacente
{
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            if (i != j && a[i][j] == 0) return false;
    return true;
}

int grad(int n, int a[101][101], int x)
{
    int d = 0;
    for (int j = 1; j <= n; j++) d += a[x][j];
    return d;
}

bool regulat(int n, int a[101][101])    // toate gradele egale
{
    for (int i = 2; i <= n; i++)
        if (grad(n, a, i) != grad(n, a, 1)) return false;
    return true;
}

int main()
{
    int x, y;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    cout << (complet(n, a) ? "complet" : "nu e complet") << "\n";
    cout << (regulat(n, a) ? "regulat" : "nu e regulat") << "\n";

    for (int i = 1; i <= n; i++)        // matricea grafului complementar
        for (int j = 1; j <= n; j++)
            b[i][j] = (i != j && a[i][j] == 0);
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++) cout << b[i][j] << " ";
        cout << "\n";
    }
    return 0;
}
