#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("rec.in");

void binar(int n)                       // apelul recursiv INAINTE de afisare: cifrele ies in ordinea corecta
{
    if (n > 0)
    {
        binar(n / 2);
        cout << n % 2;
    }
}

void cresc(int n)                       // 1 2 ... n
{
    if (n > 0)
    {
        cresc(n - 1);
        cout << n << " ";
    }
}

void descresc(int n)                    // n ... 2 1 (afisare INAINTE de apel)
{
    if (n > 0)
    {
        cout << n << " ";
        descresc(n - 1);
    }
}

void dublu(int n)                       // doua apeluri: 1 2 1 3 1 2 1 ...
{
    if (n > 0)
    {
        dublu(n - 1);
        cout << n << " ";
        dublu(n - 1);
    }
}

int main()
{
    int n;
    fin >> n;                           // 1 <= n <= 6
    cout << "binar: ";
    binar(n);
    cout << "\ncresc: ";
    cresc(n);
    cout << "\ndescresc: ";
    descresc(n);
    cout << "\ndublu: ";
    dublu(n);
    cout << "\n";
    return 0;
}
